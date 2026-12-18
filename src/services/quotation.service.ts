import { pool, isDatabaseConnected } from '../config/db';
import { AppError } from '../utils/app-error.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';

const QUOTATIONS_KEY = 'quotations';

export interface StoredQuotation {
  id: string;
  quotationNo: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  [key: string]: any;
}

class QuotationService {
  private mapRowToQuotation(r: any): StoredQuotation {
    const payload = typeof r.data === 'string' ? JSON.parse(r.data) : (r.data || {});
    return {
      ...payload,
      id: r.id,
      quotationNo: r.quotation_no || payload.quotationNo || r.id,
      status: r.status || payload.status || 'SENT',
      createdAt: payload.createdAt || (r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString()),
      updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : payload.updatedAt || new Date().toISOString(),
    };
  }

  async getAllQuotations(): Promise<StoredQuotation[]> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM quotations ORDER BY created_at DESC');
        if (res.rows) {
          return res.rows.map((r: any) => this.mapRowToQuotation(r));
        }
      } catch (err: any) {
        console.warn('⚡ Using persistent local store for quotations:', err.message);
      }
    }

    return getLocalCollection<StoredQuotation[]>(QUOTATIONS_KEY, []);
  }

  async getQuotationById(id: string): Promise<StoredQuotation> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM quotations WHERE id = $1 LIMIT 1', [id]);
        if (res.rows && res.rows.length > 0) {
          return this.mapRowToQuotation(res.rows[0]);
        }
      } catch (err: any) {
        console.warn('Quotation fetch fallback:', err.message);
      }
    }

    const localList = getLocalCollection<StoredQuotation[]>(QUOTATIONS_KEY, []);
    const found = localList.find((q) => q.id === id);
    if (!found) {
      throw new AppError('Quotation not found.', 404);
    }
    return found;
  }

  async createQuotation(input: Record<string, any>): Promise<StoredQuotation> {
    const nowIso = new Date().toISOString();
    const id = typeof input.id === 'string' && input.id.trim() ? input.id.trim() : `quot-${Date.now()}`;
    const quotationNo = String(input.quotationNo || input.quotation_no || `QTN-${Date.now().toString().slice(-6)}`).trim();
    const status = String(input.status || 'SENT').trim().toUpperCase();

    const quotation: StoredQuotation = {
      ...input,
      id,
      quotationNo,
      status,
      createdAt: input.createdAt || nowIso,
      updatedAt: nowIso,
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO quotations (id, quotation_no, status, data, created_at, updated_at)
           VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
           ON CONFLICT (id) DO UPDATE SET
             quotation_no = EXCLUDED.quotation_no,
             status = EXCLUDED.status,
             data = EXCLUDED.data,
             updated_at = CURRENT_TIMESTAMP`,
          [quotation.id, quotation.quotationNo, quotation.status, JSON.stringify(quotation)]
        );
      } catch (err: any) {
        console.warn('Neon DB quotation insert fallback:', err.message);
      }
    }

    const localList = getLocalCollection<StoredQuotation[]>(QUOTATIONS_KEY, []);
    setLocalCollection(QUOTATIONS_KEY, [quotation, ...localList.filter((q) => q.id !== quotation.id)]);
    return quotation;
  }

  async updateQuotation(id: string, input: Record<string, any>): Promise<StoredQuotation> {
    const existing = await this.getQuotationById(id);
    const updated: StoredQuotation = {
      ...existing,
      ...input,
      id,
      quotationNo: String(input.quotationNo || input.quotation_no || existing.quotationNo).trim(),
      status: String(input.status || existing.status || 'SENT').trim().toUpperCase(),
      updatedAt: new Date().toISOString(),
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `UPDATE quotations
           SET quotation_no = $2,
               status = $3,
               data = $4,
               updated_at = CURRENT_TIMESTAMP
           WHERE id = $1`,
          [id, updated.quotationNo, updated.status, JSON.stringify(updated)]
        );
      } catch (err: any) {
        console.warn('Neon DB quotation update fallback:', err.message);
      }
    }

    const localList = getLocalCollection<StoredQuotation[]>(QUOTATIONS_KEY, []);
    const existsLocally = localList.some((q) => q.id === id);
    const nextList = existsLocally ? localList.map((q) => (q.id === id ? updated : q)) : [updated, ...localList];
    setLocalCollection(QUOTATIONS_KEY, nextList);
    return updated;
  }

  async deleteQuotation(id: string): Promise<boolean> {
    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM quotations WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Neon DB quotation delete fallback:', err.message);
      }
    }

    const localList = getLocalCollection<StoredQuotation[]>(QUOTATIONS_KEY, []);
    setLocalCollection(
      QUOTATIONS_KEY,
      localList.filter((q) => q.id !== id)
    );
    return true;
  }
}

export default new QuotationService();
