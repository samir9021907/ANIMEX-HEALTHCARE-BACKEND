import { pool, isDatabaseConnected } from '../config/db';
import { IDealer } from '../interface/dealer.interface';
import { DEALERS } from '../data/seedData';
import { AppError } from '../utils/app-error.util';
import { getCached, setCached, invalidateCache } from '../utils/ttl-cache.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';

const DEALERS_KEY = 'dealers';

class DealerService {
  private mapRowToDealer(r: any): IDealer {
    return {
      id: r.id,
      firmName: r.firm_name,
      contactName: r.contact_name,
      phone: r.phone,
      email: r.email,
      district: r.district,
      state: r.state,
      address: r.address,
      status: r.status,
      created_at: r.created_at,
    };
  }

  private normalizePhoneDigits(phone: string): string {
    let digits = String(phone || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    return digits;
  }

  private validateDealerFields(data: any, isPartial = false) {
    if (!isPartial || data.firmName !== undefined) {
      if (!data.firmName || String(data.firmName).trim().length < 3) {
        throw new AppError('Valid Firm / Store Name (min 3 characters) is required.', 400);
      }
    }
    if (!isPartial || data.contactName !== undefined) {
      if (!data.contactName || String(data.contactName).trim().length < 3) {
        throw new AppError('Valid Contact Person Name (min 3 characters) is required.', 400);
      }
    }
    if (!isPartial || data.phone !== undefined) {
      const digits = this.normalizePhoneDigits(data.phone);
      if (!/^[6-9]\d{9}$/.test(digits)) {
        throw new AppError('Valid 10-digit Indian mobile number (starting with 6-9) is required.', 400);
      }
    }
    if (data.email && String(data.email).trim()) {
      if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(String(data.email).trim())) {
        throw new AppError('Please provide a valid email address.', 400);
      }
    }
  }

  async getAllDealers(filters: { state?: string; district?: string; includePending?: boolean }): Promise<IDealer[]> {
    const cached = getCached<IDealer[]>('dealers');
    if (cached && cached.length > 0) {
      return this.filterDealers(cached, filters);
    }

    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM dealers ORDER BY created_at DESC');
        if (res.rows && res.rows.length > 0) {
          const list: IDealer[] = res.rows.map((r: any) => this.mapRowToDealer(r));
          setCached('dealers', list);
          return this.filterDealers(list, filters);
        }
      } catch (err: any) {
        console.warn('⚡ Using persistent local store for dealers query:', err.message);
      }
    }

    const localList = getLocalCollection<IDealer[]>(DEALERS_KEY, DEALERS as any);
    return this.filterDealers(localList, filters);
  }

  private filterDealers(dealers: IDealer[], filters: { state?: string; district?: string; includePending?: boolean }): IDealer[] {
    let result = [...dealers];

    if (!filters.includePending) {
      result = result.filter((d) => !d.status || d.status === 'APPROVED');
    }

    if (filters.state) {
      result = result.filter((d) => d.state.toLowerCase() === String(filters.state).toLowerCase());
    }

    if (filters.district) {
      result = result.filter((d) => d.district.toLowerCase() === String(filters.district).toLowerCase());
    }

    return result;
  }

  async registerDealer(data: any, isAdmin = false): Promise<IDealer> {
    this.validateDealerFields(data, false);

    const allowedStatuses = ['PENDING', 'APPROVED', 'REJECTED'];
    const resolvedStatus = isAdmin && allowedStatuses.includes(data.status) ? data.status : 'PENDING';
    const id = typeof data.id === 'string' && data.id.trim() ? data.id.trim() : `dlr-${Date.now()}`;
    const cleanDigits = this.normalizePhoneDigits(data.phone);

    const newDealer: IDealer = {
      id,
      firmName: String(data.firmName).trim(),
      contactName: String(data.contactName).trim(),
      phone: `+91 ${cleanDigits}`,
      email: data.email ? String(data.email).trim() : '',
      district: data.district ? String(data.district).trim() : '',
      state: data.state ? String(data.state).trim() : '',
      address: data.address ? String(data.address).trim() : '',
      status: resolvedStatus,
      created_at: new Date(),
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO dealers (id, firm_name, contact_name, phone, email, district, state, address, status)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [
            newDealer.id,
            newDealer.firmName,
            newDealer.contactName,
            newDealer.phone,
            newDealer.email,
            newDealer.district,
            newDealer.state,
            newDealer.address,
            newDealer.status,
          ]
        );
      } catch (err: any) {
        console.warn('Neon DB dealer insert fallback:', err.message);
      }
    }

    invalidateCache('dealers');
    const localList = getLocalCollection<IDealer[]>(DEALERS_KEY, DEALERS as any);
    setLocalCollection(DEALERS_KEY, [newDealer, ...localList.filter((d) => d.id !== newDealer.id)]);
    return newDealer;
  }

  async updateDealer(id: string, data: any): Promise<IDealer> {
    this.validateDealerFields(data, true);
    const formattedPhone = data.phone !== undefined ? `+91 ${this.normalizePhoneDigits(data.phone)}` : null;

    if (isDatabaseConnected()) {
      try {
        const res = await pool.query(
          `UPDATE dealers
           SET firm_name = COALESCE($2, firm_name),
               contact_name = COALESCE($3, contact_name),
               phone = COALESCE($4, phone),
               email = COALESCE($5, email),
               district = COALESCE($6, district),
               state = COALESCE($7, state),
               address = COALESCE($8, address),
               status = COALESCE($9, status)
           WHERE id = $1
           RETURNING *`,
          [
            id,
            data.firmName !== undefined ? String(data.firmName).trim() : null,
            data.contactName !== undefined ? String(data.contactName).trim() : null,
            formattedPhone,
            data.email !== undefined ? String(data.email).trim() : null,
            data.district !== undefined ? String(data.district).trim() : null,
            data.state !== undefined ? String(data.state).trim() : null,
            data.address !== undefined ? String(data.address).trim() : null,
            data.status ?? null,
          ]
        );

        if (res.rows && res.rows.length > 0) {
          const updated = this.mapRowToDealer(res.rows[0]);
          invalidateCache('dealers');
          const localList = getLocalCollection<IDealer[]>(DEALERS_KEY, DEALERS as any);
          setLocalCollection(
            DEALERS_KEY,
            localList.map((d) => (d.id === id ? updated : d))
          );
          return updated;
        }
      } catch (err: any) {
        console.warn('Neon DB dealer edit fallback:', err.message);
      }
    }

    invalidateCache('dealers');
    const localList = getLocalCollection<IDealer[]>(DEALERS_KEY, DEALERS as any);
    const idx = localList.findIndex((d) => d.id === id);
    if (idx !== -1) {
      const updated = { ...localList[idx], ...data, ...(formattedPhone ? { phone: formattedPhone } : {}) };
      localList[idx] = updated;
      setLocalCollection(DEALERS_KEY, localList);
      return updated;
    }

    throw new AppError('Dealer not found', 404);
  }

  async updateDealerStatus(id: string, status: 'APPROVED' | 'REJECTED' | 'PENDING'): Promise<IDealer> {
    if (!['APPROVED', 'REJECTED', 'PENDING'].includes(status)) {
      throw new AppError('Invalid dealer status.', 400);
    }

    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('UPDATE dealers SET status = $1 WHERE id = $2 RETURNING *', [status, id]);
        if (res.rows && res.rows.length > 0) {
          const updated = this.mapRowToDealer(res.rows[0]);
          invalidateCache('dealers');
          const localList = getLocalCollection<IDealer[]>(DEALERS_KEY, DEALERS as any);
          setLocalCollection(
            DEALERS_KEY,
            localList.map((d) => (d.id === id ? updated : d))
          );
          return updated;
        }
      } catch (err: any) {
        console.warn('Neon DB dealer update fallback:', err.message);
      }
    }

    invalidateCache('dealers');
    const localList = getLocalCollection<IDealer[]>(DEALERS_KEY, DEALERS as any);
    const idx = localList.findIndex((d) => d.id === id);
    if (idx === -1) {
      throw new AppError('Dealer not found', 404);
    }

    localList[idx] = { ...localList[idx], status };
    setLocalCollection(DEALERS_KEY, localList);
    return localList[idx];
  }

  async deleteDealer(id: string): Promise<boolean> {
    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM dealers WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Neon DB dealer delete fallback:', err.message);
      }
    }

    invalidateCache('dealers');
    const localList = getLocalCollection<IDealer[]>(DEALERS_KEY, DEALERS as any);
    setLocalCollection(
      DEALERS_KEY,
      localList.filter((d) => d.id !== id)
    );
    return true;
  }
}

export default new DealerService();
