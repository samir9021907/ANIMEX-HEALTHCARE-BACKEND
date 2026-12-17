import { pool, isDatabaseConnected } from '../config/db';
import { PRODUCT_REVIEWS, SeedReview } from '../data/seedData';
import { AppError } from '../utils/app-error.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';
import { invalidateCache } from '../utils/ttl-cache.util';

const REVIEWS_KEY = 'product_reviews';

const mapRow = (r: any): SeedReview => ({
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
});

export class ReviewService {
  private async loadAll(): Promise<SeedReview[]> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM product_reviews ORDER BY created_at DESC');
        if (res.rows && res.rows.length > 0) {
          return res.rows.map(mapRow);
        }
      } catch (err: any) {
        console.warn('Reviews DB read fallback:', err.message);
      }
    }
    return getLocalCollection<SeedReview[]>(REVIEWS_KEY, PRODUCT_REVIEWS);
  }

  async getAllReviews(includeHidden = false): Promise<SeedReview[]> {
    const all = await this.loadAll();
    if (includeHidden) return all;
    return all.filter((r) => r.status === 'APPROVED');
  }

  async getReviewsByProduct(productId: string): Promise<SeedReview[]> {
    const all = await this.loadAll();
    return all.filter((r) => r.productId === productId && r.status === 'APPROVED');
  }

  async getRatingSummaryMap(): Promise<Record<string, { rating: number; reviewCount: number }>> {
    const approved = await this.getAllReviews(false);
    const grouped: Record<string, { sum: number; count: number }> = {};
    for (const r of approved) {
      if (!grouped[r.productId]) grouped[r.productId] = { sum: 0, count: 0 };
      grouped[r.productId].sum += Number(r.rating || 5);
      grouped[r.productId].count += 1;
    }
    const out: Record<string, { rating: number; reviewCount: number }> = {};
    for (const [pid, stats] of Object.entries(grouped)) {
      out[pid] = {
        rating: Math.round((stats.sum / stats.count) * 10) / 10,
        reviewCount: stats.count,
      };
    }
    return out;
  }

  async createReview(data: any): Promise<SeedReview> {
    const productId = String(data.productId || '').trim();
    const reviewerName = String(data.reviewerName || '').trim();
    const location = String(data.location || '').trim();
    const animalType = String(data.animalType || '').trim();
    const comment = String(data.comment || '').trim();
    const rating = Math.round(Number(data.rating || 0));

    if (!productId || reviewerName.length < 2 || comment.length < 8) {
      throw new AppError('Product, reviewer name (min 2 chars), and review comment (min 8 chars) are required.', 400);
    }
    if (rating < 1 || rating > 5) {
      throw new AppError('Rating must be between 1 and 5.', 400);
    }

    const newReview: SeedReview = {
      id: `rev-${Date.now()}`,
      productId,
      reviewerName,
      location: location || 'Maharashtra, India',
      animalType: animalType || 'Dairy / Livestock Farmer',
      rating,
      comment,
      verified: false,
      status: 'APPROVED',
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
        console.warn('Review DB insert fallback:', err.message);
      }
    }

    const current = getLocalCollection<SeedReview[]>(REVIEWS_KEY, PRODUCT_REVIEWS);
    setLocalCollection(REVIEWS_KEY, [newReview, ...current]);
    invalidateCache('products');
    return newReview;
  }

  async updateReviewStatus(
    id: string,
    updates: { status?: 'APPROVED' | 'PENDING' | 'HIDDEN'; verified?: boolean }
  ): Promise<SeedReview> {
    const allowed = ['APPROVED', 'PENDING', 'HIDDEN'];
    if (updates.status && !allowed.includes(updates.status)) {
      throw new AppError('Invalid review status.', 400);
    }

    const all = await this.loadAll();
    const target = all.find((r) => r.id === id);
    if (!target) throw new AppError('Review not found.', 404);

    const updated: SeedReview = {
      ...target,
      status: updates.status ?? target.status,
      verified: typeof updates.verified === 'boolean' ? updates.verified : target.verified,
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `UPDATE product_reviews SET status = $2, verified = $3 WHERE id = $1`,
          [id, updated.status, updated.verified]
        );
      } catch (err: any) {
        console.warn('Review DB update fallback:', err.message);
      }
    }

    setLocalCollection(
      REVIEWS_KEY,
      all.map((r) => (r.id === id ? updated : r))
    );
    invalidateCache('products');
    return updated;
  }

  async deleteReview(id: string): Promise<boolean> {
    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM product_reviews WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Review DB delete fallback:', err.message);
      }
    }
    const all = await this.loadAll();
    setLocalCollection(
      REVIEWS_KEY,
      all.filter((r) => r.id !== id)
    );
    invalidateCache('products');
    return true;
  }
}

export default new ReviewService();
