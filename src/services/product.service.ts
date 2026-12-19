import { pool, isDatabaseConnected } from '../config/db';
import { IProduct } from '../interface/product.interface';
import { PRODUCTS, CATEGORIES } from '../data/seedData';
import { AppError } from '../utils/app-error.util';
import { getCached, setCached, invalidateCache } from '../utils/ttl-cache.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';
import reviewService from './review.service';

const PRODUCTS_KEY = 'products';
const PRODUCTS_SEED_V2_KEY = 'products_seed_v4';

class ProductService {
  private mapRowToProduct(r: any): IProduct {
    const parseJson = (val: any, fallback: any) => {
      if (typeof val === 'string') {
        try { return JSON.parse(val); } catch { return fallback; }
      }
      return val ?? fallback;
    };

    return {
      id: r.id,
      title: r.title,
      slug: r.slug,
      sku: r.sku,
      category: r.category,
      subCategory: r.sub_category || '',
      summary: r.summary,
      description: r.description,
      targetAnimals: r.target_animals || [],
      isFeatured: r.is_featured,
      isBestSeller: r.is_bestseller,
      image: r.image,
      images: parseJson(r.images, []),
      videoUrl: r.video_url || '',
      variants: r.variants || [],
      variantMrps: parseJson(r.variant_mrps, {}),
      benefits: r.benefits || [],
      ingredients: parseJson(r.ingredients, []),
      dosage: r.dosage,
      diseases: r.diseases || [],
      mrp: r.mrp || '',
      storageInfo: r.storage_info || '',
      created_at: r.created_at,
    };
  }

  private mergeLocalSeedV2(list: IProduct[]): IProduct[] {
    const seededV2 = getLocalCollection<boolean>(PRODUCTS_SEED_V2_KEY, false);
    const seedById = new Map(PRODUCTS.map((sp: any) => [sp.id, sp]));
    const existingIds = new Set(list.map((p) => p.id));
    let changed = false;

    const updatedList = list.map((p) => {
      const seed: any = seedById.get(p.id);
      if (!seed) return p;
      const missingAngles = !Array.isArray(p.images) || p.images.length < 5;
      const missingSub = !p.subCategory;
      const needsMonograph = !Array.isArray(p.benefits) || p.benefits.length < 6 || String(p.mrp || '').includes('MRP');
      if (!seededV2 || missingAngles || missingSub || needsMonograph) {
        changed = true;
        return {
          ...p,
          category: p.category || seed.category,
          subCategory: p.subCategory || seed.subCategory || '',
          description: needsMonograph ? (seed.description || p.description) : p.description,
          benefits: needsMonograph ? (seed.benefits || p.benefits) : p.benefits,
          ingredients: needsMonograph ? (seed.ingredients || p.ingredients) : p.ingredients,
          dosage: needsMonograph ? (seed.dosage || p.dosage) : p.dosage,
          diseases: !Array.isArray(p.diseases) || p.diseases.length === 0 || needsMonograph ? (seed.diseases || p.diseases) : p.diseases,
          mrp: String(p.mrp || '').includes('MRP') ? (seed.mrp || p.mrp) : p.mrp,
          image: !seededV2 ? seed.image : p.image,
          images: missingAngles ? (seed.images || [seed.image]) : p.images,
          variantMrps: p.variantMrps && Object.keys(p.variantMrps).length > 0 ? p.variantMrps : (seed.variantMrps || {}),
          videoUrl: p.videoUrl || seed.videoUrl || '',
        };
      }
      return p;
    });

    for (const sp of PRODUCTS as any[]) {
      if (!existingIds.has(sp.id)) {
        updatedList.push(sp);
        changed = true;
      }
    }

    if (changed || !seededV2) {
      setLocalCollection(PRODUCTS_KEY, updatedList);
      setLocalCollection(PRODUCTS_SEED_V2_KEY, true);
    }
    return updatedList;
  }

  private async enrichWithRatings(list: IProduct[]): Promise<IProduct[]> {
    const ratingMap = await reviewService.getRatingSummaryMap();
    const seedById = new Map(PRODUCTS.map((sp: any) => [sp.id, sp]));
    return list.map((p) => {
      const stats = ratingMap[p.id];
      const seed: any = seedById.get(p.id);
      const images =
        Array.isArray(p.images) && p.images.length > 0
          ? p.images
          : (seed?.images && seed.images.length > 0 ? seed.images : [p.image].filter(Boolean));

      return {
        ...p,
        subCategory: p.subCategory || seed?.subCategory || '',
        images,
        variantMrps:
          p.variantMrps && Object.keys(p.variantMrps).length > 0
            ? p.variantMrps
            : (seed?.variantMrps || {}),
        videoUrl: p.videoUrl || seed?.videoUrl || '',
        mrp: p.mrp || seed?.mrp || '',
        storageInfo: p.storageInfo || seed?.storageInfo || '',
        rating: stats ? stats.rating : 0,
        reviewCount: stats ? stats.reviewCount : 0,
      };
    });
  }

  async getAllProducts(filters: {
    search?: string;
    animal?: string;
    category?: string;
    subCategory?: string;
    disease?: string;
    isFeatured?: string;
    isBestSeller?: string;
  }): Promise<IProduct[]> {
    const cached = getCached<IProduct[]>('products');
    if (cached && cached.length > 0) {
      return this.applyFilters(await this.enrichWithRatings(cached), filters);
    }

    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
        if (res.rows && res.rows.length > 0) {
          const list: IProduct[] = res.rows.map((r: any) => this.mapRowToProduct(r));
          setCached('products', list);
          return this.applyFilters(await this.enrichWithRatings(list), filters);
        }
      } catch (err: any) {
        console.warn('⚡ Using persistent local store for products query:', err.message);
      }
    }

    const rawLocalList = getLocalCollection<IProduct[]>(PRODUCTS_KEY, PRODUCTS as any);
    const localList = this.mergeLocalSeedV2(rawLocalList);
    return this.applyFilters(await this.enrichWithRatings(localList), filters);
  }

  private applyFilters(products: IProduct[], filters: any): IProduct[] {
    let result = [...products];

    if (filters.search) {
      const q = String(filters.search).toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.summary && p.summary.toLowerCase().includes(q)) ||
          (p.description && p.description.toLowerCase().includes(q)) ||
          p.sku.toLowerCase().includes(q)
      );
    }

    if (filters.animal) {
      const animalUpper = String(filters.animal).toUpperCase();
      result = result.filter((p) => p.targetAnimals && p.targetAnimals.includes(animalUpper as any));
    }

    if (filters.category) {
      const catSlug = String(filters.category).toLowerCase();
      result = result.filter((p) => {
        const cat = CATEGORIES.find((c) => c.slug === catSlug || c.name.toLowerCase() === catSlug);
        return cat ? p.category === cat.name : p.category.toLowerCase() === catSlug;
      });
    }

    if (filters.subCategory) {
      const subLower = String(filters.subCategory).toLowerCase();
      result = result.filter((p) => (p.subCategory || '').toLowerCase() === subLower);
    }

    if (filters.disease) {
      const disSlug = String(filters.disease).toLowerCase();
      result = result.filter((p) => p.diseases && p.diseases.includes(disSlug));
    }

    if (filters.isFeatured === 'true') {
      result = result.filter((p) => p.isFeatured);
    }

    if (filters.isBestSeller === 'true') {
      result = result.filter((p) => p.isBestSeller);
    }

    return result;
  }

  async getProductById(idOrSlug: string): Promise<IProduct> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM products WHERE id = $1 OR slug = $1 LIMIT 1', [idOrSlug]);
        if (res.rows && res.rows.length > 0) {
          const [enriched] = await this.enrichWithRatings([this.mapRowToProduct(res.rows[0])]);
          return enriched;
        }
      } catch (err: any) {
        console.warn('Product find fallback:', err.message);
      }
    }

    const localList = getLocalCollection<IProduct[]>(PRODUCTS_KEY, PRODUCTS as any);
    const found = localList.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
    if (!found) {
      throw new AppError('Product not found', 404);
    }
    const [enriched] = await this.enrichWithRatings([found]);
    return enriched;
  }

  async createProduct(data: any): Promise<IProduct> {
    if (!data.title || !String(data.title).trim()) {
      throw new AppError('Product title is required.', 400);
    }

    const id = typeof data.id === 'string' && data.id.trim() ? data.id.trim() : `prod-${Date.now()}`;
    const rawSlug = String(data.slug || data.title || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const slug = rawSlug || id;

    const mainImage = data.image || '/images/calcimex-gold.jpg';
    const images = Array.isArray(data.images) && data.images.length > 0 ? data.images : [mainImage];

    const newProduct: IProduct = {
      id,
      slug,
      title: String(data.title).trim(),
      sku: data.sku || `SKU-${Date.now()}`,
      category: data.category || 'General',
      subCategory: data.subCategory || '',
      summary: data.summary || '',
      description: data.description || '',
      targetAnimals: data.targetAnimals || ['COW', 'BUFFALO'],
      isFeatured: !!data.isFeatured,
      isBestSeller: !!data.isBestSeller,
      image: mainImage,
      images,
      videoUrl: data.videoUrl || '',
      variants: data.variants || ['1 Litre', '5 Litre'],
      variantMrps: data.variantMrps && typeof data.variantMrps === 'object' ? data.variantMrps : {},
      benefits: data.benefits || [],
      ingredients: data.ingredients || [],
      dosage: data.dosage || '',
      diseases: data.diseases || [],
      mrp: data.mrp || '',
      storageInfo: data.storageInfo || 'Store in a cool, dry place away from direct sunlight. Shelf Life: 24 Months.',
      created_at: new Date(),
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO products (id, title, slug, sku, category, sub_category, summary, description, target_animals, is_featured, is_bestseller, image, images, video_url, variants, variant_mrps, benefits, ingredients, dosage, diseases, mrp, storage_info)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22)`,
          [
            newProduct.id,
            newProduct.title,
            newProduct.slug,
            newProduct.sku,
            newProduct.category,
            newProduct.subCategory || '',
            newProduct.summary,
            newProduct.description,
            newProduct.targetAnimals,
            newProduct.isFeatured,
            newProduct.isBestSeller,
            newProduct.image,
            JSON.stringify(newProduct.images || []),
            newProduct.videoUrl || '',
            newProduct.variants,
            JSON.stringify(newProduct.variantMrps || {}),
            newProduct.benefits,
            JSON.stringify(newProduct.ingredients),
            newProduct.dosage,
            newProduct.diseases,
            newProduct.mrp || '',
            newProduct.storageInfo || '',
          ]
        );
      } catch (err: any) {
        console.warn('Neon DB insert fallback:', err.message);
      }
    }

    invalidateCache('products');
    const localList = getLocalCollection<IProduct[]>(PRODUCTS_KEY, PRODUCTS as any);
    setLocalCollection(PRODUCTS_KEY, [newProduct, ...localList.filter((p) => p.id !== newProduct.id)]);
    return newProduct;
  }

  async updateProduct(id: string, data: any): Promise<IProduct> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query(
          `UPDATE products
           SET title = COALESCE($2, title),
               slug = COALESCE($3, slug),
               sku = COALESCE($4, sku),
               category = COALESCE($5, category),
               summary = COALESCE($6, summary),
               description = COALESCE($7, description),
               target_animals = COALESCE($8::text[], target_animals),
               is_featured = COALESCE($9, is_featured),
               is_bestseller = COALESCE($10, is_bestseller),
               image = COALESCE($11, image),
               variants = COALESCE($12::text[], variants),
               benefits = COALESCE($13::text[], benefits),
               ingredients = COALESCE($14::jsonb, ingredients),
               dosage = COALESCE($15, dosage),
               diseases = COALESCE($16::text[], diseases),
               mrp = COALESCE($17, mrp),
               storage_info = COALESCE($18, storage_info),
               sub_category = COALESCE($19, sub_category),
               images = COALESCE($20::jsonb, images),
               variant_mrps = COALESCE($21::jsonb, variant_mrps),
               video_url = COALESCE($22, video_url)
           WHERE id = $1
           RETURNING *`,
          [
            id,
            data.title ?? null,
            data.slug ?? null,
            data.sku ?? null,
            data.category ?? null,
            data.summary ?? null,
            data.description ?? null,
            Array.isArray(data.targetAnimals) ? data.targetAnimals : null,
            typeof data.isFeatured === 'boolean' ? data.isFeatured : null,
            typeof data.isBestSeller === 'boolean' ? data.isBestSeller : null,
            data.image ?? null,
            Array.isArray(data.variants) ? data.variants : null,
            Array.isArray(data.benefits) ? data.benefits : null,
            Array.isArray(data.ingredients) ? JSON.stringify(data.ingredients) : null,
            data.dosage ?? null,
            Array.isArray(data.diseases) ? data.diseases : null,
            data.mrp ?? null,
            data.storageInfo ?? null,
            data.subCategory ?? null,
            Array.isArray(data.images) ? JSON.stringify(data.images) : null,
            data.variantMrps && typeof data.variantMrps === 'object' ? JSON.stringify(data.variantMrps) : null,
            data.videoUrl ?? null,
          ]
        );

        if (res.rows && res.rows.length > 0) {
          const updated = this.mapRowToProduct(res.rows[0]);
          invalidateCache('products');
          const localList = getLocalCollection<IProduct[]>(PRODUCTS_KEY, PRODUCTS as any);
          setLocalCollection(
            PRODUCTS_KEY,
            localList.map((p) => (p.id === id ? updated : p))
          );
          return updated;
        }
      } catch (err: any) {
        console.warn('Neon DB update fallback:', err.message);
      }
    }

    invalidateCache('products');
    const localList = getLocalCollection<IProduct[]>(PRODUCTS_KEY, PRODUCTS as any);
    const idx = localList.findIndex((p) => p.id === id);
    if (idx !== -1) {
      const updated = { ...localList[idx], ...data };
      localList[idx] = updated;
      setLocalCollection(PRODUCTS_KEY, localList);
      return updated;
    }

    throw new AppError('Product not found', 404);
  }

  async deleteProduct(id: string): Promise<boolean> {
    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM products WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Neon DB delete fallback:', err.message);
      }
    }

    invalidateCache('products');
    const localList = getLocalCollection<IProduct[]>(PRODUCTS_KEY, PRODUCTS as any);
    setLocalCollection(
      PRODUCTS_KEY,
      localList.filter((p) => p.id !== id)
    );
    return true;
  }
}

export default new ProductService();
