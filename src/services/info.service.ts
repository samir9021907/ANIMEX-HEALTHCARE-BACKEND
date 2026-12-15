import { pool } from '../config/db';
import { CATEGORIES, DISEASES, BLOGS, CERTIFICATES, TESTIMONIALS, FAQS, COMPANY_DETAILS, SeedDisease, SeedBlog } from '../data/seedData';
import productService from './product.service';
import dealerService from './dealer.service';
import enquiryService from './enquiry.service';
import { AppError } from '../utils/app-error.util';
import { getCached, setCached, invalidateCache } from '../utils/ttl-cache.util';

class InfoService {
  private inMemoryDiseases: SeedDisease[] = [...DISEASES];
  private inMemoryBlogs: SeedBlog[] = [...BLOGS];

  private mapRowToBlog(r: any): SeedBlog {
    return {
      id: r.id,
      title: r.title,
      slug: r.slug,
      excerpt: r.excerpt || '',
      content: r.content || '',
      coverImage: r.cover_image || '',
      category: r.category || 'Livestock Nutrition',
      date: r.date || new Date().toISOString().split('T')[0],
    };
  }

  private async ensureBlogsTable() {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS blogs (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL,
        excerpt TEXT,
        content TEXT,
        cover_image TEXT,
        category VARCHAR(100),
        date VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
  }

  private mapRowToDisease(r: any): SeedDisease {
    return {
      id: r.id,
      name: r.name,
      slug: r.slug,
      summary: r.summary || '',
      symptoms: r.symptoms || '',
      category: r.category || 'Metabolic & Nutrition',
      targetAnimals: r.target_animals || [],
    };
  }

  private async ensureDiseasesTable() {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS diseases (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL,
        summary TEXT,
        symptoms TEXT,
        category VARCHAR(100),
        target_animals TEXT[],
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
  }

  private async syncLinkedProductsForDisease(diseaseSlug: string, linkedProductIds?: string[]) {
    if (!Array.isArray(linkedProductIds)) return;
    try {
      if (linkedProductIds.length === 0) {
        await pool.query(
          `UPDATE products SET diseases = array_remove(COALESCE(diseases, ARRAY[]::text[]), $1)`,
          [diseaseSlug]
        );
      } else {
        await pool.query(
          `UPDATE products SET diseases = array_remove(COALESCE(diseases, ARRAY[]::text[]), $1) WHERE NOT (id = ANY($2::text[]))`,
          [diseaseSlug, linkedProductIds]
        );
        await pool.query(
          `UPDATE products SET diseases = array_append(COALESCE(diseases, ARRAY[]::text[]), $1) WHERE id = ANY($2::text[]) AND NOT ($1 = ANY(COALESCE(diseases, ARRAY[]::text[])))`,
          [diseaseSlug, linkedProductIds]
        );
      }
      invalidateCache('products');
    } catch (err: any) {
      console.warn('Linked products disease sync warning:', err.message);
    }
  }

  getCategories() {
    return CATEGORIES;
  }

  async getDiseases(): Promise<SeedDisease[]> {
    const cached = getCached<SeedDisease[]>('diseases');
    if (cached && cached.length > 0) {
      return cached;
    }

    try {
      const res = await pool.query('SELECT * FROM diseases ORDER BY created_at DESC');
      if (res.rows && res.rows.length > 0) {
        const list = res.rows.map((r: any) => this.mapRowToDisease(r));
        setCached('diseases', list);
        return list;
      }
    } catch (err: any) {
      console.warn('⚡ Using memory store for diseases:', err.message);
    }
    return this.inMemoryDiseases;
  }

  async createDisease(data: any): Promise<SeedDisease> {
    if (!data.name || !String(data.name).trim()) {
      throw new AppError('Disease name is required.', 400);
    }
    const id = typeof data.id === 'string' && data.id.trim() ? data.id.trim() : `dis-${Date.now()}`;
    const rawSlug = String(data.slug || data.name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const slug = rawSlug || id;

    const newDisease: SeedDisease = {
      id,
      name: String(data.name).trim(),
      slug,
      summary: String(data.summary || '').trim(),
      symptoms: String(data.symptoms || '').trim(),
      category: String(data.category || 'Metabolic & Nutrition').trim(),
      targetAnimals: Array.isArray(data.targetAnimals) && data.targetAnimals.length > 0 ? data.targetAnimals : ['COW', 'BUFFALO'],
    };

    try {
      await this.ensureDiseasesTable();
      await pool.query(
        `INSERT INTO diseases (id, name, slug, summary, symptoms, category, target_animals)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          newDisease.id,
          newDisease.name,
          newDisease.slug,
          newDisease.summary,
          newDisease.symptoms,
          newDisease.category,
          newDisease.targetAnimals,
        ]
      );
      await this.syncLinkedProductsForDisease(newDisease.slug, data.linkedProductIds);
    } catch (err: any) {
      console.warn('Neon DB disease insert fallback:', err.message);
    }

    invalidateCache('diseases');
    this.inMemoryDiseases.unshift(newDisease);
    return newDisease;
  }

  async updateDisease(id: string, data: any): Promise<SeedDisease> {
    try {
      await this.ensureDiseasesTable();
      const res = await pool.query(
        `UPDATE diseases
         SET name = COALESCE($2, name),
             summary = COALESCE($3, summary),
             symptoms = COALESCE($4, symptoms),
             category = COALESCE($5, category),
             target_animals = COALESCE($6::text[], target_animals)
         WHERE id = $1
         RETURNING *`,
        [
          id,
          data.name ?? null,
          data.summary ?? null,
          data.symptoms ?? null,
          data.category ?? null,
          Array.isArray(data.targetAnimals) ? data.targetAnimals : null,
        ]
      );
      if (res.rows && res.rows.length > 0) {
        const updated = this.mapRowToDisease(res.rows[0]);
        await this.syncLinkedProductsForDisease(updated.slug, data.linkedProductIds);
        invalidateCache('diseases');
        const memIdx = this.inMemoryDiseases.findIndex(d => d.id === id);
        if (memIdx !== -1) this.inMemoryDiseases[memIdx] = updated;
        else this.inMemoryDiseases.unshift(updated);
        return updated;
      }
    } catch (err: any) {
      console.warn('Neon DB disease update fallback:', err.message);
    }

    invalidateCache('diseases');
    const idx = this.inMemoryDiseases.findIndex(d => d.id === id);
    if (idx !== -1) {
      this.inMemoryDiseases[idx] = { ...this.inMemoryDiseases[idx], ...data };
      return this.inMemoryDiseases[idx];
    }

    throw new AppError('Disease solution not found', 404);
  }

  async deleteDisease(id: string): Promise<boolean> {
    try {
      const existing = await pool.query('SELECT slug FROM diseases WHERE id = $1 LIMIT 1', [id]);
      const slug = existing.rows?.[0]?.slug;
      await pool.query('DELETE FROM diseases WHERE id = $1', [id]);
      if (slug) {
        await pool.query(
          `UPDATE products SET diseases = array_remove(COALESCE(diseases, ARRAY[]::text[]), $1)`,
          [slug]
        );
      }
    } catch (err: any) {
      console.warn('Neon DB disease delete fallback:', err.message);
    }

    invalidateCache('diseases');
    invalidateCache('products');
    this.inMemoryDiseases = this.inMemoryDiseases.filter(d => d.id !== id);
    return true;
  }

  async getBlogs(): Promise<SeedBlog[]> {
    const cached = getCached<SeedBlog[]>('blogs');
    if (cached && cached.length > 0) {
      return cached;
    }

    try {
      const res = await pool.query('SELECT * FROM blogs ORDER BY created_at DESC');
      if (res.rows && res.rows.length > 0) {
        const list = res.rows.map((r: any) => this.mapRowToBlog(r));
        setCached('blogs', list);
        return list;
      }
    } catch (err: any) {
      console.warn('⚡ Using memory store for blogs:', err.message);
    }
    return this.inMemoryBlogs;
  }

  async createBlog(data: any): Promise<SeedBlog> {
    if (!data.title || !String(data.title).trim()) {
      throw new AppError('Article title is required.', 400);
    }
    const id = typeof data.id === 'string' && data.id.trim() ? data.id.trim() : `blog-${Date.now()}`;
    const rawSlug = String(data.slug || data.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const slug = rawSlug || id;

    const newBlog: SeedBlog = {
      id,
      title: String(data.title).trim(),
      slug,
      excerpt: String(data.excerpt || '').trim(),
      content: String(data.content || data.excerpt || '').trim(),
      coverImage: String(data.coverImage || '').trim(),
      category: String(data.category || 'Livestock Nutrition').trim(),
      date: String(data.date || new Date().toISOString().split('T')[0]).trim(),
    };

    try {
      await this.ensureBlogsTable();
      await pool.query(
        `INSERT INTO blogs (id, title, slug, excerpt, content, cover_image, category, date)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          newBlog.id,
          newBlog.title,
          newBlog.slug,
          newBlog.excerpt,
          newBlog.content,
          newBlog.coverImage,
          newBlog.category,
          newBlog.date,
        ]
      );
    } catch (err: any) {
      console.warn('Neon DB blog insert fallback:', err.message);
    }

    invalidateCache('blogs');
    this.inMemoryBlogs.unshift(newBlog);
    return newBlog;
  }

  async updateBlog(id: string, data: any): Promise<SeedBlog> {
    try {
      await this.ensureBlogsTable();
      const res = await pool.query(
        `UPDATE blogs
         SET title = COALESCE($2, title),
             excerpt = COALESCE($3, excerpt),
             content = COALESCE($4, content),
             cover_image = COALESCE($5, cover_image),
             category = COALESCE($6, category),
             date = COALESCE($7, date)
         WHERE id = $1
         RETURNING *`,
        [
          id,
          data.title ?? null,
          data.excerpt ?? null,
          data.content ?? null,
          data.coverImage ?? null,
          data.category ?? null,
          data.date ?? null,
        ]
      );
      if (res.rows && res.rows.length > 0) {
        const updated = this.mapRowToBlog(res.rows[0]);
        invalidateCache('blogs');
        const memIdx = this.inMemoryBlogs.findIndex(b => b.id === id);
        if (memIdx !== -1) this.inMemoryBlogs[memIdx] = updated;
        else this.inMemoryBlogs.unshift(updated);
        return updated;
      }
    } catch (err: any) {
      console.warn('Neon DB blog update fallback:', err.message);
    }

    invalidateCache('blogs');
    const idx = this.inMemoryBlogs.findIndex(b => b.id === id);
    if (idx !== -1) {
      this.inMemoryBlogs[idx] = { ...this.inMemoryBlogs[idx], ...data };
      return this.inMemoryBlogs[idx];
    }

    throw new AppError('Blog article not found', 404);
  }

  async deleteBlog(id: string): Promise<boolean> {
    try {
      await pool.query('DELETE FROM blogs WHERE id = $1', [id]);
    } catch (err: any) {
      console.warn('Neon DB blog delete fallback:', err.message);
    }

    invalidateCache('blogs');
    this.inMemoryBlogs = this.inMemoryBlogs.filter(b => b.id !== id);
    return true;
  }

  async getCertificates() {
    try {
      const res = await pool.query('SELECT * FROM certificates');
      if (res.rows && res.rows.length > 0) {
        return res.rows.map((r: any) => ({
          id: r.id,
          title: r.title,
          issuedBy: r.issued_by,
          imageUrl: r.image_url,
        }));
      }
    } catch (err: any) {
      console.warn('⚡ Using memory store for certificates:', err.message);
    }
    return CERTIFICATES;
  }

  getTestimonials() {
    return TESTIMONIALS;
  }

  getFaqs() {
    return FAQS;
  }

  getCompanyDetails() {
    return COMPANY_DETAILS;
  }

  async getAdminStats() {
    const products = await productService.getAllProducts({});
    const dealers = await dealerService.getAllDealers({});
    const enquiries = await enquiryService.getAllEnquiries();

    return {
      totalProducts: products.length,
      totalDealers: dealers.length,
      pendingDealers: dealers.filter(d => d.status === 'PENDING').length,
      totalEnquiries: enquiries.length,
      pendingEnquiries: enquiries.filter(e => e.status === 'PENDING').length,
      totalFarmersServed: '10,000+',
      monthlyGrowthRate: '+24.5%',
    };
  }
}

export default new InfoService();
