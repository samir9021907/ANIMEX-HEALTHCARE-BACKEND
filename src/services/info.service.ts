import { pool, isDatabaseConnected } from '../config/db';
import { CATEGORIES, DISEASES, BLOGS, CERTIFICATES, TESTIMONIALS, FAQS, COMPANY_DETAILS, SeedDisease, SeedBlog } from '../data/seedData';
import productService from './product.service';
import dealerService from './dealer.service';
import enquiryService from './enquiry.service';
import { AppError } from '../utils/app-error.util';
import { getCached, setCached, invalidateCache } from '../utils/ttl-cache.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';

const DISEASES_KEY = 'diseases';
const BLOGS_KEY = 'blogs';
const COMPANY_KEY = 'company_settings';

class InfoService {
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

  private async syncLinkedProductsForDisease(diseaseSlug: string, linkedProductIds?: string[]) {
    if (!Array.isArray(linkedProductIds)) return;
    if (isDatabaseConnected()) {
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
      } catch (err: any) {
        console.warn('Linked products disease sync warning:', err.message);
      }
    }

    const localProds = getLocalCollection<any[]>('products', []);
    if (localProds.length > 0) {
      const updated = localProds.map((p) => {
        const cur = Array.isArray(p.diseases) ? p.diseases : [];
        const has = linkedProductIds.includes(p.id);
        if (has && !cur.includes(diseaseSlug)) return { ...p, diseases: [...cur, diseaseSlug] };
        if (!has && cur.includes(diseaseSlug)) return { ...p, diseases: cur.filter((d: string) => d !== diseaseSlug) };
        return p;
      });
      setLocalCollection('products', updated);
    }
    invalidateCache('products');
  }

  getCategories() {
    return CATEGORIES;
  }

  async getDiseases(): Promise<SeedDisease[]> {
    const cached = getCached<SeedDisease[]>('diseases');
    if (cached && cached.length > 0) {
      return cached;
    }

    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM diseases ORDER BY created_at DESC');
        if (res.rows && res.rows.length > 0) {
          const list = res.rows.map((r: any) => this.mapRowToDisease(r));
          setCached('diseases', list);
          return list;
        }
      } catch (err: any) {
        console.warn('⚡ Using persistent local store for diseases:', err.message);
      }
    }
    return getLocalCollection<SeedDisease[]>(DISEASES_KEY, DISEASES);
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

    if (isDatabaseConnected()) {
      try {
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
      } catch (err: any) {
        console.warn('Neon DB disease insert fallback:', err.message);
      }
    }

    await this.syncLinkedProductsForDisease(newDisease.slug, data.linkedProductIds);
    invalidateCache('diseases');
    const localList = getLocalCollection<SeedDisease[]>(DISEASES_KEY, DISEASES);
    setLocalCollection(DISEASES_KEY, [newDisease, ...localList.filter((d) => d.id !== newDisease.id)]);
    return newDisease;
  }

  async updateDisease(id: string, data: any): Promise<SeedDisease> {
    if (isDatabaseConnected()) {
      try {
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
          const localList = getLocalCollection<SeedDisease[]>(DISEASES_KEY, DISEASES);
          setLocalCollection(
            DISEASES_KEY,
            localList.map((d) => (d.id === id ? updated : d))
          );
          return updated;
        }
      } catch (err: any) {
        console.warn('Neon DB disease update fallback:', err.message);
      }
    }

    invalidateCache('diseases');
    const localList = getLocalCollection<SeedDisease[]>(DISEASES_KEY, DISEASES);
    const idx = localList.findIndex((d) => d.id === id);
    if (idx !== -1) {
      const updated = { ...localList[idx], ...data };
      localList[idx] = updated;
      setLocalCollection(DISEASES_KEY, localList);
      await this.syncLinkedProductsForDisease(updated.slug, data.linkedProductIds);
      return updated;
    }

    throw new AppError('Disease solution not found', 404);
  }

  async deleteDisease(id: string): Promise<boolean> {
    let slug: string | undefined;
    if (isDatabaseConnected()) {
      try {
        const existing = await pool.query('SELECT slug FROM diseases WHERE id = $1 LIMIT 1', [id]);
        slug = existing.rows?.[0]?.slug;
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
    }

    invalidateCache('diseases');
    invalidateCache('products');
    const localList = getLocalCollection<SeedDisease[]>(DISEASES_KEY, DISEASES);
    const target = localList.find((d) => d.id === id);
    if (slug || target?.slug) {
      await this.syncLinkedProductsForDisease(slug || target!.slug, []);
    }
    setLocalCollection(
      DISEASES_KEY,
      localList.filter((d) => d.id !== id)
    );
    return true;
  }

  async getBlogs(): Promise<SeedBlog[]> {
    const cached = getCached<SeedBlog[]>('blogs');
    if (cached && cached.length > 0) {
      return cached;
    }

    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM blogs ORDER BY created_at DESC');
        if (res.rows && res.rows.length > 0) {
          const list = res.rows.map((r: any) => this.mapRowToBlog(r));
          setCached('blogs', list);
          return list;
        }
      } catch (err: any) {
        console.warn('⚡ Using persistent local store for blogs:', err.message);
      }
    }
    return getLocalCollection<SeedBlog[]>(BLOGS_KEY, BLOGS);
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

    if (isDatabaseConnected()) {
      try {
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
    }

    invalidateCache('blogs');
    const localList = getLocalCollection<SeedBlog[]>(BLOGS_KEY, BLOGS);
    setLocalCollection(BLOGS_KEY, [newBlog, ...localList.filter((b) => b.id !== newBlog.id)]);
    return newBlog;
  }

  async updateBlog(id: string, data: any): Promise<SeedBlog> {
    if (isDatabaseConnected()) {
      try {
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
          const localList = getLocalCollection<SeedBlog[]>(BLOGS_KEY, BLOGS);
          setLocalCollection(
            BLOGS_KEY,
            localList.map((b) => (b.id === id ? updated : b))
          );
          return updated;
        }
      } catch (err: any) {
        console.warn('Neon DB blog update fallback:', err.message);
      }
    }

    invalidateCache('blogs');
    const localList = getLocalCollection<SeedBlog[]>(BLOGS_KEY, BLOGS);
    const idx = localList.findIndex((b) => b.id === id);
    if (idx !== -1) {
      const updated = { ...localList[idx], ...data };
      localList[idx] = updated;
      setLocalCollection(BLOGS_KEY, localList);
      return updated;
    }

    throw new AppError('Blog article not found', 404);
  }

  async deleteBlog(id: string): Promise<boolean> {
    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM blogs WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Neon DB blog delete fallback:', err.message);
      }
    }

    invalidateCache('blogs');
    const localList = getLocalCollection<SeedBlog[]>(BLOGS_KEY, BLOGS);
    setLocalCollection(
      BLOGS_KEY,
      localList.filter((b) => b.id !== id)
    );
    return true;
  }

  async getCertificates() {
    if (isDatabaseConnected()) {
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
    }
    return CERTIFICATES;
  }

  getTestimonials() {
    return TESTIMONIALS;
  }

  getFaqs() {
    return FAQS;
  }

  private normalizeCompanyDetails(raw: Record<string, any>) {
    return {
      ...COMPANY_DETAILS,
      ...raw,
      socialLinks: {
        ...COMPANY_DETAILS.socialLinks,
        ...(raw.socialLinks && typeof raw.socialLinks === 'object' ? raw.socialLinks : {}),
      },
      companyVideos:
        Array.isArray(raw.companyVideos) && raw.companyVideos.length > 0
          ? raw.companyVideos
          : COMPANY_DETAILS.companyVideos,
      aboutGallery:
        Array.isArray(raw.aboutGallery) && raw.aboutGallery.length > 0
          ? raw.aboutGallery
          : COMPANY_DETAILS.aboutGallery,
    };
  }

  async getCompanyDetails() {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query(`SELECT settings FROM company_settings WHERE id = 'main' LIMIT 1`);
        if (res.rows && res.rows[0]?.settings) {
          return this.normalizeCompanyDetails(res.rows[0].settings);
        }
      } catch (err: any) {
        console.warn('Company settings DB read fallback:', err.message);
      }
    }
    const local = getLocalCollection(COMPANY_KEY, COMPANY_DETAILS);
    return this.normalizeCompanyDetails(local);
  }

  async updateCompanyDetails(updates: Record<string, any>) {
    const current = await this.getCompanyDetails();
    const incomingVideos = Array.isArray(updates.companyVideos)
      ? updates.companyVideos
          .filter((item: any) => item && typeof item === 'object' && String(item.url || '').trim())
          .map((item: any, idx: number) => ({
            id: String(item.id || `vid-${idx + 1}`),
            title: String(item.title || `Showcase Video ${idx + 1}`).trim(),
            caption: String(item.caption || '').trim(),
            badge: String(item.badge || 'Showcase').trim(),
            url: String(item.url || '').trim(),
            poster: String(item.poster || '').trim(),
          }))
      : current.companyVideos;
    const incomingGallery = Array.isArray(updates.aboutGallery)
      ? updates.aboutGallery
          .filter((item: any) => item && typeof item === 'object' && String(item.image || '').trim())
          .map((item: any, idx: number) => ({
            id: String(item.id || `gal-${idx + 1}`),
            title: String(item.title || 'Company Facility').trim(),
            caption: String(item.caption || '').trim(),
            badge: String(item.badge || 'Facility').trim(),
            image: String(item.image || '').trim(),
          }))
      : current.aboutGallery;

    const merged = {
      ...current,
      tollFree: updates.tollFree !== undefined ? String(updates.tollFree).trim() : current.tollFree,
      phone: updates.phone !== undefined ? String(updates.phone).trim() : current.phone,
      email: updates.email !== undefined ? String(updates.email).trim() : current.email,
      gstin: updates.gstin !== undefined ? String(updates.gstin).trim().toUpperCase() : current.gstin,
      signatoryName: updates.signatoryName !== undefined ? String(updates.signatoryName).trim() : current.signatoryName,
      signatoryDesignation:
        updates.signatoryDesignation !== undefined
          ? String(updates.signatoryDesignation).trim()
          : current.signatoryDesignation,
      address: updates.address !== undefined ? String(updates.address).trim() : current.address,
      announcement: updates.announcement !== undefined ? String(updates.announcement).trim() : current.announcement,
      companyVideoUrl:
        updates.companyVideoUrl !== undefined ? String(updates.companyVideoUrl).trim() : current.companyVideoUrl,
      companyVideoTitle:
        updates.companyVideoTitle !== undefined ? String(updates.companyVideoTitle).trim() : current.companyVideoTitle,
      companyVideos: incomingVideos,
      socialLinks:
        updates.socialLinks && typeof updates.socialLinks === 'object'
          ? {
              googleMapsUrl:
                updates.socialLinks.googleMapsUrl !== undefined
                  ? String(updates.socialLinks.googleMapsUrl).trim()
                  : current.socialLinks?.googleMapsUrl || '',
              instagram:
                updates.socialLinks.instagram !== undefined
                  ? String(updates.socialLinks.instagram).trim()
                  : current.socialLinks?.instagram || '',
              facebook:
                updates.socialLinks.facebook !== undefined
                  ? String(updates.socialLinks.facebook).trim()
                  : current.socialLinks?.facebook || '',
              youtube:
                updates.socialLinks.youtube !== undefined
                  ? String(updates.socialLinks.youtube).trim()
                  : current.socialLinks?.youtube || '',
            }
          : current.socialLinks,
      aboutGallery: incomingGallery,
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO company_settings (id, settings, updated_at)
           VALUES ('main', $1, CURRENT_TIMESTAMP)
           ON CONFLICT (id) DO UPDATE SET settings = EXCLUDED.settings, updated_at = CURRENT_TIMESTAMP`,
          [JSON.stringify(merged)]
        );
      } catch (err: any) {
        console.warn('Company settings DB update fallback:', err.message);
      }
    }

    setLocalCollection(COMPANY_KEY, merged);
    return merged;
  }

  async getAdminStats() {
    const products = await productService.getAllProducts({});
    const dealers = await dealerService.getAllDealers({ includePending: true });
    const enquiries = await enquiryService.getAllEnquiries();

    return {
      totalProducts: products.length,
      totalDealers: dealers.length,
      approvedDealers: dealers.filter((d) => d.status === 'APPROVED').length,
      pendingDealers: dealers.filter((d) => d.status === 'PENDING').length,
      totalEnquiries: enquiries.length,
      pendingEnquiries: enquiries.filter((e) => e.status === 'PENDING').length,
      totalFarmersServed: 'Growing Pan-India',
      monthlyGrowthRate: 'Active',
    };
  }
}

export default new InfoService();
