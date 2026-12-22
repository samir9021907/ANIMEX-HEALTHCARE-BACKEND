import { pool, isDatabaseConnected } from '../config/db';
import { AppError } from '../utils/app-error.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';
import { PortalAuthUser } from '../middlewares/auth.middleware';

const ORDERS_KEY = 'orders';

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
  productId: string;
  title?: string;
  packSize?: string;
  quantity: number;
  unitPrice?: number;
}

export interface StoredOrder {
  id: string;
  orderNo: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  shippingAddress: string;
  district: string;
  state: string;
  items: OrderItem[];
  totalAmount: number;
  notes: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

class OrderService {
  private mapRowToOrder(r: any): StoredOrder {
    const items = typeof r.items === 'string' ? JSON.parse(r.items) : (r.items || []);
    return {
      id: r.id,
      orderNo: r.order_no || r.id,
      customerId: r.customer_id || '',
      customerName: r.customer_name || '',
      customerPhone: r.customer_phone || '',
      customerEmail: r.customer_email || '',
      shippingAddress: r.shipping_address || '',
      district: r.district || '',
      state: r.state || '',
      items: Array.isArray(items) ? items : [],
      totalAmount: Number(r.total_amount || 0),
      notes: r.notes || '',
      status: (String(r.status || 'PENDING').toUpperCase() as OrderStatus),
      createdAt: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
      updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : new Date().toISOString(),
    };
  }

  private async readAllOrders(): Promise<StoredOrder[]> {
    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
        if (res.rows) {
          return res.rows.map((r: any) => this.mapRowToOrder(r));
        }
      } catch (err: any) {
        console.warn('⚡ Using persistent local store for orders:', err.message);
      }
    }
    return getLocalCollection<StoredOrder[]>(ORDERS_KEY, []);
  }

  async getOrders(user: PortalAuthUser): Promise<StoredOrder[]> {
    const all = await this.readAllOrders();
    if (user.role === 'ADMIN') {
      return all;
    }
    return all.filter((o) => o.customerId === user.id);
  }

  async getOrderById(id: string, user: PortalAuthUser): Promise<StoredOrder> {
    let found: StoredOrder | null = null;

    if (isDatabaseConnected()) {
      try {
        const res = await pool.query('SELECT * FROM orders WHERE id = $1 LIMIT 1', [id]);
        if (res.rows && res.rows.length > 0) {
          found = this.mapRowToOrder(res.rows[0]);
        }
      } catch (err: any) {
        console.warn('Order fetch fallback:', err.message);
      }
    }

    if (!found) {
      const localList = getLocalCollection<StoredOrder[]>(ORDERS_KEY, []);
      found = localList.find((o) => o.id === id) || null;
    }

    if (!found) {
      throw new AppError('Order not found.', 404);
    }

    if (user.role !== 'ADMIN' && found.customerId !== user.id) {
      throw new AppError('Access denied: you can only view your own orders.', 403);
    }

    return found;
  }

  async createOrder(input: Record<string, any>, user: PortalAuthUser): Promise<StoredOrder> {
    const items = Array.isArray(input.items) ? input.items : [];
    if (items.length === 0) {
      throw new AppError('Order must contain at least one item.', 400);
    }

    const nowIso = new Date().toISOString();
    const id = typeof input.id === 'string' && input.id.trim() ? input.id.trim() : `ord-${Date.now()}`;
    const orderNo = String(input.orderNo || `ORD-${Date.now().toString().slice(-6)}`).trim();

    const computedTotal = items.reduce((sum: number, item: any) => {
      const qty = Number(item.quantity || 1);
      const price = Number(item.unitPrice || 0);
      return sum + qty * price;
    }, 0);

    const customerId =
      user.role === 'ADMIN' && typeof input.customerId === 'string' && input.customerId.trim()
        ? input.customerId.trim()
        : user.id;

    const order: StoredOrder = {
      id,
      orderNo,
      customerId,
      customerName: String(input.customerName || user.name || '').trim(),
      customerPhone: String(input.customerPhone || user.phone || '').trim(),
      customerEmail: String(input.customerEmail || user.email || '').trim(),
      shippingAddress: String(input.shippingAddress || '').trim(),
      district: String(input.district || '').trim(),
      state: String(input.state || '').trim(),
      items,
      totalAmount: input.totalAmount !== undefined ? Number(input.totalAmount) : computedTotal,
      notes: String(input.notes || '').trim(),
      status: user.role === 'ADMIN' && input.status ? (String(input.status).toUpperCase() as OrderStatus) : 'PENDING',
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `INSERT INTO orders (
             id, order_no, customer_id, customer_name, customer_phone, customer_email,
             shipping_address, district, state, items, total_amount, notes, status,
             created_at, updated_at
           )
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`,
          [
            order.id,
            order.orderNo,
            order.customerId,
            order.customerName,
            order.customerPhone,
            order.customerEmail,
            order.shippingAddress,
            order.district,
            order.state,
            JSON.stringify(order.items),
            order.totalAmount,
            order.notes,
            order.status,
          ]
        );
      } catch (err: any) {
        console.warn('Neon DB order insert fallback:', err.message);
      }
    }

    const localList = getLocalCollection<StoredOrder[]>(ORDERS_KEY, []);
    setLocalCollection(ORDERS_KEY, [order, ...localList.filter((o) => o.id !== order.id)]);
    return order;
  }

  async updateOrder(id: string, input: Record<string, any>, user: PortalAuthUser): Promise<StoredOrder> {
    const existing = await this.getOrderById(id, user);

    let nextStatus: OrderStatus = existing.status;
    if (input.status !== undefined) {
      const requestedStatus = String(input.status).trim().toUpperCase() as OrderStatus;
      if (user.role === 'ADMIN') {
        nextStatus = requestedStatus;
      } else {
        // Customers may only cancel their own PENDING order
        if (requestedStatus !== 'CANCELLED' || existing.status !== 'PENDING') {
          throw new AppError('Customers can only cancel orders that are still PENDING.', 403);
        }
        nextStatus = 'CANCELLED';
      }
    }

    const nextItems = Array.isArray(input.items) && input.items.length > 0 ? input.items : existing.items;
    const computedTotal = nextItems.reduce((sum: number, item: any) => {
      const qty = Number(item.quantity || 1);
      const price = Number(item.unitPrice || 0);
      return sum + qty * price;
    }, 0);

    const updated: StoredOrder = {
      ...existing,
      customerName: input.customerName !== undefined ? String(input.customerName).trim() : existing.customerName,
      customerPhone: input.customerPhone !== undefined ? String(input.customerPhone).trim() : existing.customerPhone,
      customerEmail: input.customerEmail !== undefined ? String(input.customerEmail).trim() : existing.customerEmail,
      shippingAddress: input.shippingAddress !== undefined ? String(input.shippingAddress).trim() : existing.shippingAddress,
      district: input.district !== undefined ? String(input.district).trim() : existing.district,
      state: input.state !== undefined ? String(input.state).trim() : existing.state,
      items: nextItems,
      totalAmount:
        input.totalAmount !== undefined
          ? Number(input.totalAmount)
          : Array.isArray(input.items)
          ? computedTotal
          : existing.totalAmount,
      notes: input.notes !== undefined ? String(input.notes).trim() : existing.notes,
      status: nextStatus,
      updatedAt: new Date().toISOString(),
    };

    if (isDatabaseConnected()) {
      try {
        await pool.query(
          `UPDATE orders
           SET customer_name = $2,
               customer_phone = $3,
               customer_email = $4,
               shipping_address = $5,
               district = $6,
               state = $7,
               items = $8,
               total_amount = $9,
               notes = $10,
               status = $11,
               updated_at = CURRENT_TIMESTAMP
           WHERE id = $1`,
          [
            id,
            updated.customerName,
            updated.customerPhone,
            updated.customerEmail,
            updated.shippingAddress,
            updated.district,
            updated.state,
            JSON.stringify(updated.items),
            updated.totalAmount,
            updated.notes,
            updated.status,
          ]
        );
      } catch (err: any) {
        console.warn('Neon DB order update fallback:', err.message);
      }
    }

    const localList = getLocalCollection<StoredOrder[]>(ORDERS_KEY, []);
    const existsLocally = localList.some((o) => o.id === id);
    const nextList = existsLocally ? localList.map((o) => (o.id === id ? updated : o)) : [updated, ...localList];
    setLocalCollection(ORDERS_KEY, nextList);
    return updated;
  }

  async deleteOrder(id: string): Promise<boolean> {
    if (isDatabaseConnected()) {
      try {
        await pool.query('DELETE FROM orders WHERE id = $1', [id]);
      } catch (err: any) {
        console.warn('Neon DB order delete fallback:', err.message);
      }
    }

    const localList = getLocalCollection<StoredOrder[]>(ORDERS_KEY, []);
    setLocalCollection(
      ORDERS_KEY,
      localList.filter((o) => o.id !== id)
    );
    return true;
  }
}

export default new OrderService();
