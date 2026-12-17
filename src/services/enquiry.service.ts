import { pool, isDatabaseConnected } from '../config/db';
import { IEnquiry } from '../interface/enquiry.interface';
import { AppError } from '../utils/app-error.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';

const ENQUIRIES_KEY = 'enquiries';

const DEFAULT_ENQUIRIES: IEnquiry[] = [
  {
    id: 'enq-1',
    name: 'Karan Rahane',
    phone: '+91 87998 83858',
    email: 'karanrahane@gmail.com',
    message: 'Need bulk price for 100 cans of Cal-Gold 5 Litre',
    productId: 'prod-1',
    status: 'PENDING',
    createdAt: '2026-08-01',
  },
];

class EnquiryService {
  async getAllEnquiries(): Promise<IEnquiry[]> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM enquiries ORDER BY created_at DESC');
        if (res.rows && res.rows.length > 0) {
          return res.rows.map((r: any) => ({
            id: r.id,
            name: r.name,
            phone: r.phone,
            email: r.email,
            district: r.district,
            state: r.state,
            subject: r.subject,
            message: r.message,
            productId: r.product_id,
            status: r.status,
            createdAt: r.created_at ? new Date(r.created_at).toISOString().split('T')[0] : '',
          }));
        }
      } catch (err: any) {
        console.warn('⚡ Using persistent local store for enquiries query:', err.message);
      }
    }

    return getLocalCollection<IEnquiry[]>(ENQUIRIES_KEY, DEFAULT_ENQUIRIES);
  }

  async createEnquiry(data: any): Promise<IEnquiry> {
    if (!data.name || !data.phone || !data.message) {
      throw new AppError('Name, phone, and message are required fields.', 400);
    }

    const newEnquiry: IEnquiry = {
      id: `enq-${Date.now()}`,
      name: String(data.name).trim(),
      phone: String(data.phone).trim(),
      email: data.email ? String(data.email).trim() : '',
      district: data.district ? String(data.district).trim() : '',
      state: data.state ? String(data.state).trim() : '',
      subject: data.subject ? String(data.subject).trim() : '',
      message: String(data.message).trim(),
      productId: data.productId || null,
      status: 'PENDING',
      createdAt: new Date().toISOString().split('T')[0],
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO enquiries (id, name, phone, email, district, state, subject, message, product_id, status)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
          [
            newEnquiry.id,
            newEnquiry.name,
            newEnquiry.phone,
            newEnquiry.email,
            newEnquiry.district,
            newEnquiry.state,
            newEnquiry.subject,
            newEnquiry.message,
            newEnquiry.productId,
            newEnquiry.status,
          ]
        );
      } catch (err: any) {
        console.warn('Neon DB enquiry insert fallback:', err.message);
      }
    }

    const localList = getLocalCollection<IEnquiry[]>(ENQUIRIES_KEY, DEFAULT_ENQUIRIES);
    setLocalCollection(ENQUIRIES_KEY, [newEnquiry, ...localList]);
    return newEnquiry;
  }

  async updateEnquiryStatus(id: string, status: string): Promise<IEnquiry> {
    const allowedStatuses = ['PENDING', 'IN_PROGRESS', 'COMPLETED'];
    if (!allowedStatuses.includes(status)) {
      throw new AppError('Invalid enquiry status.', 400);
    }

    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('UPDATE enquiries SET status = $1 WHERE id = $2 RETURNING *', [status, id]);
        if (res.rows && res.rows.length > 0) {
          const r = res.rows[0];
          const updated: IEnquiry = {
            id: r.id,
            name: r.name,
            phone: r.phone,
            email: r.email,
            district: r.district,
            state: r.state,
            subject: r.subject,
            message: r.message,
            productId: r.product_id,
            status: r.status,
            createdAt: r.created_at ? new Date(r.created_at).toISOString().split('T')[0] : '',
          };
          const localList = getLocalCollection<IEnquiry[]>(ENQUIRIES_KEY, DEFAULT_ENQUIRIES);
          setLocalCollection(
            ENQUIRIES_KEY,
            localList.map((e) => (e.id === id ? updated : e))
          );
          return updated;
        }
      } catch (err: any) {
        console.warn('Neon DB enquiry status update fallback:', err.message);
      }
    }

    const localList = getLocalCollection<IEnquiry[]>(ENQUIRIES_KEY, DEFAULT_ENQUIRIES);
    const idx = localList.findIndex((e) => e.id === id);
    if (idx !== -1) {
      localList[idx] = { ...localList[idx], status: status as IEnquiry['status'] };
      setLocalCollection(ENQUIRIES_KEY, localList);
      return localList[idx];
    }

    throw new AppError('Enquiry not found', 404);
  }

  async deleteEnquiry(id: string): Promise<boolean> {
    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM enquiries WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Neon DB enquiry delete fallback:', err.message);
      }
    }

    const localList = getLocalCollection<IEnquiry[]>(ENQUIRIES_KEY, DEFAULT_ENQUIRIES);
    setLocalCollection(
      ENQUIRIES_KEY,
      localList.filter((e) => e.id !== id)
    );
    return true;
  }
}

export default new EnquiryService();
