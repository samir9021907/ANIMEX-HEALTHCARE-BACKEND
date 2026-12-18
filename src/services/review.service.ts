import { pool, isDatabaseConnected } from '../config/db';
import { PRODUCT_REVIEWS, SeedReview } from '../data/seedData';
import { AppError } from '../utils/app-error.util';
import { getCached, setCached, invalidateCache } from '../utils/ttl-cache.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';

const REVIEWS_KEY = 'product_reviews';
const REVIEWS_CACHE_KEY = 'product_reviews_all';
const ALLOWED_STATUSES: SeedReview['status'][] = ['APPROVED', 'PENDING', 'HIDDEN'];

export interface RatingSummary {
  rating: number;
  reviewCount: number;
}

class ReviewService {
  private mapRowToReview(r: any): SeedReview {
    return {
      id: r.id,
      productId: r.product_id,
      reviewerName: r.reviewer_name,
      location: r.location || '',
      animalType: r.animal_type || '',
      rating: Number(r.rating || 5),
      comment: r.comment,
      verified: Boolean(r.verified),
      status: (r.status || 'APPROVED') as SeedReview['status'],
      createdAt: r.created_at ? new Date(r.created_at).toISOString().split('T')[0] : '',
    };
  }

  private async fetchAllStoredReviews(): Promise<SeedReview[]> {
    const cached = getCached<SeedReview[]>(REVIEWS_CACHE_KEY);
    if (cached) {
      return cached;
    }

    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM product_reviews ORDER BY created_at DESC');
        if (res.rows && res.rows.length > 0) {
          const list = res.rows.map((r: any) => this.mapRowToReview(r));
          setCached(REVIEWS_CACHE_KEY, list);
          return list;
        }
      } catch (err: any) {
        console.warn('⚡ Using persistent local store for product reviews:', err.message);
      }
    }

    return getLocalCollection<SeedReview[]>(REVIEWS_KEY, PRODUCT_REVIEWS);
  }

  async getRatingSummaryMap(): Promise<Record<string, RatingSummary>> {
    const reviews = await this.fetchAllStoredReviews();
    const totals: Record<string, { sum: number; count: number }> = {};

    for (const rev of reviews) {
      if (rev.status !== 'APPROVED') continue;
      if (!totals[rev.productId]) {
        totals[rev.productId] = { sum: 0, count: 0 };
      }
      totals[rev.productId].sum += Number(rev.rating || 0);
      totals[rev.productId].count += 1;
    }

    const summaryMap: Record<string, RatingSummary> = {};
    for (const [productId, { sum, count }] of Object.entries(totals)) {
      summaryMap[productId] = {
        rating: count > 0 ? Math.round((sum / count) * 10) / 10 : 0,
        reviewCount: count,
      };
    }

    return summaryMap;
  }

  async getAllReviews(filters: { productId?: string; includeAll?: boolean } = {}): Promise<SeedReview[]> {
    let list = await this.fetchAllStoredReviews();

    if (!filters.includeAll) {
      list = list.filter((r) => r.status === 'APPROVED');
    }

    if (filters.productId) {
      list = list.filter((r) => r.productId === filters.productId);
    }

    return list;
  }

  async getReviewsByProduct(productId: string, includeAll = false): Promise<SeedReview[]> {
    return this.getAllReviews({ productId, includeAll });
  }

  async createReview(data: any): Promise<SeedReview> {
    const productId = String(data.productId || '').trim();
    const reviewerName = String(data.reviewerName || '').trim();
    const comment = String(data.comment || '').trim();
    const rating = Number(data.rating);

    if (!productId || !reviewerName || !comment) {
      throw new AppError('Product ID, reviewer name, and comment are required.', 400);
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new AppError('Rating must be a whole number between 1 and 5.', 400);
    }

    const newReview: SeedReview = {
      id: typeof data.id === 'string' && data.id.trim() ? data.id.trim() : `rev-${Date.now()}`,
      productId,
      reviewerName,
      location: String(data.location || '').trim(),
      animalType: String(data.animalType || '').trim(),
      rating,
      comment,
      verified: Boolean(data.verified),
      status: ALLOWED_STATUSES.includes(data.status) ? data.status : 'APPROVED',
      createdAt: new Date().toISOString().split('T')[0],
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO product_reviews (id, product_id, reviewer_name, location, animal_type, rating, comment, verified, status)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [
            newReview.id,
            newReview.productId,
            newReview.reviewerName,
            newReview.location,
            newReview.animalType,
            newReview.rating,
            newReview.comment,
            newReview.verified,
            newReview.status,
          ]
        );
      } catch (err: any) {
        console.warn('Neon DB review insert fallback:', err.message);
      }
    }

    invalidateCache(REVIEWS_CACHE_KEY);
    const localList = getLocalCollection<SeedReview[]>(REVIEWS_KEY, PRODUCT_REVIEWS);
    setLocalCollection(REVIEWS_KEY, [newReview, ...localList.filter((r) => r.id !== newReview.id)]);
    return newReview;
  }

  async updateReview(id: string, data: { status?: SeedReview['status']; verified?: boolean }): Promise<SeedReview> {
    if (data.status !== undefined && !ALLOWED_STATUSES.includes(data.status)) {
      throw new AppError('Invalid review status.', 400);
    }

    if (isDatabaseConnected()) {
      try {
        const res = await pool.query(
          `UPDATE product_reviews
           SET status = COALESCE($2, status),
               verified = COALESCE($3, verified)
           WHERE id = $1
           RETURNING *`,
          [id, data.status ?? null, typeof data.verified === 'boolean' ? data.verified : null]
        );
        if (res.rows && res.rows.length > 0) {
          const updated = this.mapRowToReview(res.rows[0]);
          invalidateCache(REVIEWS_CACHE_KEY);
          const localList = getLocalCollection<SeedReview[]>(REVIEWS_KEY, PRODUCT_REVIEWS);
          setLocalCollection(
            REVIEWS_KEY,
            localList.map((r) => (r.id === id ? updated : r))
          );
          return updated;
        }
      } catch (err: any) {
        console.warn('Neon DB review update fallback:', err.message);
      }
    }

    invalidateCache(REVIEWS_CACHE_KEY);
    const localList = getLocalCollection<SeedReview[]>(REVIEWS_KEY, PRODUCT_REVIEWS);
    const idx = localList.findIndex((r) => r.id === id);
    if (idx === -1) {
      throw new AppError('Review not found', 404);
    }

    const updated: SeedReview = {
      ...localList[idx],
      ...(data.status !== undefined ? { status: data.status } : {}),
      ...(typeof data.verified === 'boolean' ? { verified: data.verified } : {}),
    };
    localList[idx] = updated;
    setLocalCollection(REVIEWS_KEY, localList);
    return updated;
  }

  async deleteReview(id: string): Promise<boolean> {
    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM product_reviews WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Neon DB review delete fallback:', err.message);
      }
    }

    invalidateCache(REVIEWS_CACHE_KEY);
    const localList = getLocalCollection<SeedReview[]>(REVIEWS_KEY, PRODUCT_REVIEWS);
    setLocalCollection(
      REVIEWS_KEY,
      localList.filter((r) => r.id !== id)
    );
    return true;
  }
}

export default new ReviewService();
