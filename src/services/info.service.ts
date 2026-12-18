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
const CERTIFICATES_KEY = 'certificates';

const DEFAULT_ABOUT_CONTENT = {
  aboutHeroBadge: 'ROC Pune Registered • ISO 9001:2015 & GMP Formulations',
  aboutHeroDescription:
    'Headquartered in Kopargaon, Maharashtra, ANIMEX Animal Health Care Private Limited develops high bio-availability veterinary nutritional supplements, chelated mineral mixtures, hepato-protective liver tonics, and herbal uterine restoratives engineered for Indian dairy farms, poultry integrators, goat breeders, and veterinary practitioners.',
  aboutHighlights: [
    { label: 'Incorporation Year', value: '26 May 2026', sub: 'ROC Pune Registered' },
    { label: 'Quality Compliance', value: 'ISO & GMP', sub: 'ISO 9001:2015 Formulations' },
    { label: 'Product Portfolio', value: 'Core Veterinary SKUs', sub: 'Dairy, Goat, Poultry & Herbal' },
    { label: 'Central Dispatch Hub', value: 'Kopargaon', sub: 'Ahilyanagar, Maharashtra' },
  ],
  aboutStoryBadge: 'Our Purpose & Story',
  aboutStoryHeading: 'Empowering Dairy Farmers With Reliable, Research-Backed Animal Nutrition',
  aboutStoryPara1:
    "India's livestock economy depends on healthy dairy animals, resilient goats and sheep, and productive poultry flocks. Post-calving milk fever, mineral deficiencies, liver toxin stress, and seasonal anorexia directly impact rural farm profitability.",
  aboutStoryPara2:
    'Incorporated in Maharashtra under the Ministry of Corporate Affairs (ROC Pune), ANIMEX Animal Health Care Private Limited bridges the gap between clinical veterinary science and practical farm-gate affordability—delivering potent oral calcium gels, liquid vitamin tonics, rumenotorics, and organic chelated mineral mixtures across India.',
  aboutStoryPill1: 'Veterinarian Recommended Formulas',
  aboutStoryPill2: 'Fast Regional & Pan-India Dispatch',
  aboutVision:
    "To become one of India's most trusted veterinary nutrition and herbal animal healthcare companies—recognized by veterinarians, medical stores, and livestock producers for consistent batch quality, transparent pricing, and measurable milk and growth outcomes.",
  aboutMissionPoints: [
    'Formulate high bio-availability calcium, mineral, and herbal supplements that prevent metabolic losses at the farm level.',
    'Build a reliable network of ethical district stockists and agro-vet retail partners with timely supply and technical guidance.',
  ],
  aboutQualityBadge: 'Pharmaceutical Standards',
  aboutQualityTitle: 'Quality, Bio-Availability & Clinical Safety',
  aboutQualitySubtitle:
    'Every ANIMEX formulation follows strict veterinary nutrition standards from ingredient screening to sealed dispatch.',
  aboutQualityPillars: [
    {
      title: 'GMP-Grade Packaging',
      desc: 'Hygienic bottling and sealed packaging lines designed to preserve potency and shelf stability.',
    },
    {
      title: 'Chelated Nutrition',
      desc: 'Amino-acid chelated trace minerals engineered for superior rumen and intestinal absorption.',
    },
    {
      title: 'Residue-Free Actives',
      desc: 'Standardized herbal galactagogues and hepatoprotectives safe for lactating dairy animals.',
    },
    {
      title: 'Batch Traceability',
      desc: 'Clear SKU codes, composition tables, and veterinary dosage guidelines on every pack.',
    },
  ],
  aboutQualitySteps: [
    {
      step: '01',
      title: 'Raw Material & Potency Assay',
      desc: 'Bio-available Calcium, organic chelated trace minerals (Cu, Zn, Mn, Co), probiotics, and standardized herbal extracts (Shatavari, Ashwagandha, Jivanti) are screened before blending.',
    },
    {
      step: '02',
      title: 'Hygienic Batch Formulation & Chelation',
      desc: 'Controlled liquid stabilization, high-density oral gel emulsification, and trace mineral micro-blending ensure uniform active concentration in every pack size.',
    },
    {
      step: '03',
      title: 'Sealed Stability & Field Verification',
      desc: 'Tamper-evident HDPE bottles, single-dose tubes, and moisture-barrier buckets carry batch SKU traceability, clinical dosage tables, and veterinarian-backed field performance.',
    },
  ],
  aboutGalleryBadge: 'Infrastructure & Operations',
  aboutGalleryTitle: 'Office, Quality & Field Gallery',
  aboutGallerySubtitle: 'Representative facility & operations showcase',
  aboutCtaTitle: 'Partner With ANIMEX for Territory Distribution or Dairy Herd Supply',
  aboutCtaSubtitle:
    'Get official wholesale rate cards, promotional leaflets, and priority dispatch directly from our Kopargaon depot.',
};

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
    const cached = getCached<any[]>('certificates');
    if (cached && cached.length > 0) {
      return cached;
    }
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM certificates ORDER BY id ASC');
        if (res.rows && res.rows.length > 0) {
          const list = res.rows.map((r: any) => ({
            id: r.id,
            title: r.title,
            issuedBy: r.issued_by,
            imageUrl: r.image_url,
          }));
          setCached('certificates', list);
          return list;
        }
      } catch (err: any) {
        console.warn('⚡ Using persistent local store for certificates:', err.message);
      }
    }
    return getLocalCollection(CERTIFICATES_KEY, CERTIFICATES);
  }

  async createCertificate(data: { title: string; issuedBy: string; imageUrl?: string }) {
    const title = String(data.title || '').trim();
    const issuedBy = String(data.issuedBy || '').trim();
    if (!title || !issuedBy) {
      throw new AppError('Certificate title and issuing authority are required.', 400);
    }
    const id = `cert-${Date.now()}`;
    const item = {
      id,
      title,
      issuedBy,
      imageUrl:
        String(data.imageUrl || '').trim() ||
        'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO certificates (id, title, issued_by, image_url) VALUES ($1, $2, $3, $4)`,
          [item.id, item.title, item.issuedBy, item.imageUrl]
        );
      } catch (err: any) {
        console.warn('Neon DB certificate insert fallback:', err.message);
      }
    }

    invalidateCache('certificates');
    const localList = getLocalCollection<any[]>(CERTIFICATES_KEY, CERTIFICATES);
    setLocalCollection(CERTIFICATES_KEY, [...localList, item]);
    return item;
  }

  async updateCertificate(id: string, data: { title?: string; issuedBy?: string; imageUrl?: string }) {
    const currentList = await this.getCertificates();
    const existing = currentList.find((c: any) => c.id === id);
    if (!existing) {
      throw new AppError('Certificate not found', 404);
    }
    const updated = {
      ...existing,
      title: data.title !== undefined ? String(data.title).trim() : existing.title,
      issuedBy: data.issuedBy !== undefined ? String(data.issuedBy).trim() : existing.issuedBy,
      imageUrl: data.imageUrl !== undefined ? String(data.imageUrl).trim() : existing.imageUrl,
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `UPDATE certificates SET title = $1, issued_by = $2, image_url = $3 WHERE id = $4`,
          [updated.title, updated.issuedBy, updated.imageUrl, id]
        );
      } catch (err: any) {
        console.warn('Neon DB certificate update fallback:', err.message);
      }
    }

    invalidateCache('certificates');
    const localList = getLocalCollection<any[]>(CERTIFICATES_KEY, CERTIFICATES);
    const idx = localList.findIndex((c: any) => c.id === id);
    if (idx !== -1) {
      localList[idx] = updated;
      setLocalCollection(CERTIFICATES_KEY, localList);
    } else {
      setLocalCollection(CERTIFICATES_KEY, [...localList, updated]);
    }
    return updated;
  }

  async deleteCertificate(id: string): Promise<boolean> {
    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM certificates WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Neon DB certificate delete fallback:', err.message);
      }
    }
    invalidateCache('certificates');
    const localList = getLocalCollection<any[]>(CERTIFICATES_KEY, CERTIFICATES);
    setLocalCollection(
      CERTIFICATES_KEY,
      localList.filter((c: any) => c.id !== id)
    );
    return true;
  }

  getTestimonials() {
    return TESTIMONIALS;
  }

  getFaqs() {
    return FAQS;
  }

  private async ensureCompanySettingsTable() {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS company_settings (
        id VARCHAR(50) PRIMARY KEY,
        settings JSONB NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
  }

  private normalizeCompanyDetails(raw: Record<string, any>) {
    return {
      ...COMPANY_DETAILS,
      ...DEFAULT_ABOUT_CONTENT,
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
      directors:
        Array.isArray(raw.directors) && raw.directors.length > 0 ? raw.directors : COMPANY_DETAILS.directors,
      aboutHighlights:
        Array.isArray(raw.aboutHighlights) && raw.aboutHighlights.length > 0
          ? raw.aboutHighlights
          : DEFAULT_ABOUT_CONTENT.aboutHighlights,
      aboutMissionPoints:
        Array.isArray(raw.aboutMissionPoints) && raw.aboutMissionPoints.length > 0
          ? raw.aboutMissionPoints
          : DEFAULT_ABOUT_CONTENT.aboutMissionPoints,
      aboutQualityPillars:
        Array.isArray(raw.aboutQualityPillars) && raw.aboutQualityPillars.length > 0
          ? raw.aboutQualityPillars
          : DEFAULT_ABOUT_CONTENT.aboutQualityPillars,
      aboutQualitySteps:
        Array.isArray(raw.aboutQualitySteps) && raw.aboutQualitySteps.length > 0
          ? raw.aboutQualitySteps
          : DEFAULT_ABOUT_CONTENT.aboutQualitySteps,
    };
  }

  async getCompanyDetails() {
    const cached = getCached<any>('company_details');
    if (cached) return cached;

    if (isDatabaseConnected()) {
      try {
        await this.ensureCompanySettingsTable();
        const res = await pool.query(`SELECT settings FROM company_settings WHERE id = 'main' LIMIT 1`);
        if (res.rows && res.rows[0]?.settings) {
          const normalized = this.normalizeCompanyDetails(res.rows[0].settings);
          setCached('company_details', normalized);
          return normalized;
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
    const str = (val: unknown, fallback: string) => (val !== undefined ? String(val).trim() : fallback);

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

    const incomingDirectors = Array.isArray(updates.directors)
      ? updates.directors
          .filter((d: any) => d && typeof d === 'object' && String(d.name || '').trim())
          .map((d: any) => ({
            name: String(d.name || '').trim(),
            din: String(d.din || '').trim(),
            designation: String(d.designation || 'Director').trim(),
            dateOfAppointment: String(d.dateOfAppointment || '').trim(),
          }))
      : current.directors;

    const incomingHighlights = Array.isArray(updates.aboutHighlights)
      ? updates.aboutHighlights
          .filter((h: any) => h && typeof h === 'object' && (String(h.label || '').trim() || String(h.value || '').trim()))
          .map((h: any) => ({
            label: String(h.label || '').trim(),
            value: String(h.value || '').trim(),
            sub: String(h.sub || '').trim(),
          }))
      : current.aboutHighlights;

    const incomingMissionPoints = Array.isArray(updates.aboutMissionPoints)
      ? updates.aboutMissionPoints.map((m: any) => String(m || '').trim()).filter(Boolean)
      : current.aboutMissionPoints;

    const incomingPillars = Array.isArray(updates.aboutQualityPillars)
      ? updates.aboutQualityPillars
          .filter((p: any) => p && typeof p === 'object' && String(p.title || '').trim())
          .map((p: any) => ({
            title: String(p.title || '').trim(),
            desc: String(p.desc || '').trim(),
          }))
      : current.aboutQualityPillars;

    const incomingSteps = Array.isArray(updates.aboutQualitySteps)
      ? updates.aboutQualitySteps
          .filter((s: any) => s && typeof s === 'object' && String(s.title || '').trim())
          .map((s: any, idx: number) => ({
            step: String(s.step || String(idx + 1).padStart(2, '0')).trim(),
            title: String(s.title || '').trim(),
            desc: String(s.desc || '').trim(),
          }))
      : current.aboutQualitySteps;

    const merged = {
      ...current,
      name: str(updates.name, current.name),
      cin: str(updates.cin, current.cin),
      incorporationDate: str(updates.incorporationDate, current.incorporationDate),
      roc: str(updates.roc, current.roc),
      classOfCompany: str(updates.classOfCompany, current.classOfCompany),
      activity: str(updates.activity, current.activity),
      authorisedCapital: str(updates.authorisedCapital, current.authorisedCapital),
      paidUpCapital: str(updates.paidUpCapital, current.paidUpCapital),
      tagline: str(updates.tagline, current.tagline),
      tollFree: str(updates.tollFree, current.tollFree),
      phone: str(updates.phone, current.phone),
      email: str(updates.email, current.email),
      gstin: updates.gstin !== undefined ? String(updates.gstin).trim().toUpperCase() : current.gstin,
      signatoryName: str(updates.signatoryName, current.signatoryName),
      signatoryDesignation: str(updates.signatoryDesignation, current.signatoryDesignation),
      address: str(updates.address, current.address),
      announcement: str(updates.announcement, current.announcement),
      companyVideoUrl: str(updates.companyVideoUrl, current.companyVideoUrl),
      companyVideoTitle: str(updates.companyVideoTitle, current.companyVideoTitle),
      companyVideos: incomingVideos,
      socialLinks:
        updates.socialLinks && typeof updates.socialLinks === 'object'
          ? {
              googleMapsUrl: str(updates.socialLinks.googleMapsUrl, current.socialLinks?.googleMapsUrl || ''),
              instagram: str(updates.socialLinks.instagram, current.socialLinks?.instagram || ''),
              facebook: str(updates.socialLinks.facebook, current.socialLinks?.facebook || ''),
              youtube: str(updates.socialLinks.youtube, current.socialLinks?.youtube || ''),
            }
          : current.socialLinks,
      aboutGallery: incomingGallery,
      directors: incomingDirectors,
      aboutHeroBadge: str(updates.aboutHeroBadge, current.aboutHeroBadge),
      aboutHeroDescription: str(updates.aboutHeroDescription, current.aboutHeroDescription),
      aboutHighlights: incomingHighlights,
      aboutStoryBadge: str(updates.aboutStoryBadge, current.aboutStoryBadge),
      aboutStoryHeading: str(updates.aboutStoryHeading, current.aboutStoryHeading),
      aboutStoryPara1: str(updates.aboutStoryPara1, current.aboutStoryPara1),
      aboutStoryPara2: str(updates.aboutStoryPara2, current.aboutStoryPara2),
      aboutStoryPill1: str(updates.aboutStoryPill1, current.aboutStoryPill1),
      aboutStoryPill2: str(updates.aboutStoryPill2, current.aboutStoryPill2),
      aboutVision: str(updates.aboutVision, current.aboutVision),
      aboutMissionPoints: incomingMissionPoints,
      aboutQualityBadge: str(updates.aboutQualityBadge, current.aboutQualityBadge),
      aboutQualityTitle: str(updates.aboutQualityTitle, current.aboutQualityTitle),
      aboutQualitySubtitle: str(updates.aboutQualitySubtitle, current.aboutQualitySubtitle),
      aboutQualityPillars: incomingPillars,
      aboutQualitySteps: incomingSteps,
      aboutGalleryBadge: str(updates.aboutGalleryBadge, current.aboutGalleryBadge),
      aboutGalleryTitle: str(updates.aboutGalleryTitle, current.aboutGalleryTitle),
      aboutGallerySubtitle: str(updates.aboutGallerySubtitle, current.aboutGallerySubtitle),
      aboutCtaTitle: str(updates.aboutCtaTitle, current.aboutCtaTitle),
      aboutCtaSubtitle: str(updates.aboutCtaSubtitle, current.aboutCtaSubtitle),
    };

    if (isDatabaseConnected()) {
      try {
        await this.ensureCompanySettingsTable();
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

    invalidateCache('company_details');
    setCached('company_details', merged);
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
