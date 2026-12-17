import { pool, isDatabaseConnected } from '../config/db';
import { AppError } from '../utils/app-error.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';

const QUOTATIONS_KEY = 'quotations';

export class QuotationService {
  async listQuotations(): Promise<any[]> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT data FROM quotations ORDER BY created_at DESC');
        if (res.rows) {
          return res.rows.map((r: any) => r.data);
        }
      } catch (err: any) {
        console.warn('Quotations DB read fallback:', err.message);
      }
    }
    return getLocalCollection<any[]>(QUOTATIONS_KEY, []);
  }

  async saveQuotation(quote: any): Promise<any> {
    if (!quote || !quote.id || !quote.quotationNo) {
      throw new AppError('Valid quotation id and quotationNo are required.', 400);
    }

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO quotations (id, quotation_no, status, data, updated_at)
           VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
           ON CONFLICT (id) DO UPDATE SET
             quotation_no = EXCLUDED.quotation_no,
             status = EXCLUDED.status,
             data = EXCLUDED.data,
             updated_at = CURRENT_TIMESTAMP`,
          [quote.id, quote.quotationNo, quote.status || 'SENT', JSON.stringify(quote)]
        );
      } catch (err: any) {
        console.warn('Quotation DB upsert fallback:', err.message);
      }
    }

    const current = getLocalCollection<any[]>(QUOTATIONS_KEY, []);
    const next = [quote, ...current.filter((q) => q.id !== quote.id)];
    setLocalCollection(QUOTATIONS_KEY, next);
    return quote;
  }

  async updateStatus(id: string, status: string): Promise<any> {
    const allowed = ['SENT', 'ACCEPTED', 'CONVERTED', 'REJECTED'];
    if (!allowed.includes(status)) {
      throw new AppError('Invalid quotation status.', 400);
    }

    const current = await this.listQuotations();
    const target = current.find((q) => q.id === id);
    if (!target) throw new AppError('Quotation not found.', 404);

    const updated = { ...target, status };
    return this.saveQuotation(updated);
  }

  async deleteQuotation(id: string): Promise<boolean> {
    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM quotations WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Quotation DB delete fallback:', err.message);
      }
    }
    const current = getLocalCollection<any[]>(QUOTATIONS_KEY, []);
    setLocalCollection(
      QUOTATIONS_KEY,
      current.filter((q) => q.id !== id)
    );
    return true;
  }
}

export default new QuotationService();
