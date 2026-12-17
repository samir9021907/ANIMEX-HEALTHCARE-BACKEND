import { pool, isDatabaseConnected } from '../config/db';
import { getCached, setCached, invalidateCache } from '../utils/ttl-cache.util';
import { getLocalCollection, setLocalCollection } from '../utils/local-store.util';

export interface SiteVisitStats {
  totalViews: number;
  uniqueVisitors: number;
  todayViews: number;
  todayDate: string;
  lastVisitedAt: string | null;
  lastPage: string;
  source: 'neon_db' | 'memory_fallback';
}

const ANALYTICS_CACHE_KEY = 'site_views';
const ANALYTICS_CACHE_TTL_MS = 30 * 1000; // 30 seconds

const getIstDate = (): string => {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  } catch {
    return new Date().toISOString().split('T')[0];
  }
};

class AnalyticsService {
  private tablesEnsured = false;
  private inMemoryVisitors = new Set<string>();
  private inMemoryStats: SiteVisitStats = {
    totalViews: 0,
    uniqueVisitors: 0,
    todayViews: 0,
    todayDate: getIstDate(),
    lastVisitedAt: null,
    lastPage: '#/home',
    source: 'memory_fallback',
  };

  private async ensureTables() {
    if (this.tablesEnsured) return;
    await pool.query(`
      CREATE TABLE IF NOT EXISTS site_analytics (
        id VARCHAR(50) PRIMARY KEY,
        total_views BIGINT NOT NULL DEFAULT 0,
        unique_visitors BIGINT NOT NULL DEFAULT 0,
        today_views BIGINT NOT NULL DEFAULT 0,
        today_date VARCHAR(20) NOT NULL DEFAULT '',
        last_visited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_page VARCHAR(120) DEFAULT '#/home',
        last_origin VARCHAR(255) DEFAULT ''
      );
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS site_visitors (
        visitor_id VARCHAR(120) PRIMARY KEY,
        first_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        visit_count INT NOT NULL DEFAULT 1,
        last_page VARCHAR(120) DEFAULT '#/home',
        last_origin VARCHAR(255) DEFAULT ''
      );
    `);
    await pool.query(
      `INSERT INTO site_analytics (id, total_views, unique_visitors, today_views, today_date)
       VALUES ('main', 0, 0, 0, $1)
       ON CONFLICT (id) DO NOTHING;`,
      [getIstDate()]
    );
    this.tablesEnsured = true;
  }

  private mapRow(row: any): SiteVisitStats {
    const todayIst = getIstDate();
    const rowDate = String(row.today_date || '');
    const todayViews = rowDate === todayIst ? Number(row.today_views || 0) : 0;
    return {
      totalViews: Number(row.total_views || 0),
      uniqueVisitors: Number(row.unique_visitors || 0),
      todayViews,
      todayDate: todayIst,
      lastVisitedAt: row.last_visited_at ? new Date(row.last_visited_at).toISOString() : null,
      lastPage: String(row.last_page || '#/home'),
      source: 'neon_db',
    };
  }

  async recordVisit(payload: { visitorId?: string; page?: string; origin?: string }): Promise<SiteVisitStats> {
    const todayIst = getIstDate();
    const rawVisitorId = String(payload.visitorId || '').trim().slice(0, 100);
    const visitorId = rawVisitorId || `anon-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const page = String(payload.page || '#/home').trim().slice(0, 120) || '#/home';
    const origin = String(payload.origin || '').trim().slice(0, 255);

    if (isDatabaseConnected()) {
      try {
        await this.ensureTables();

        const visitorRes = await pool.query(
          `INSERT INTO site_visitors (visitor_id, last_page, last_origin, visit_count, first_seen, last_seen)
           VALUES ($1, $2, $3, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
           ON CONFLICT (visitor_id) DO UPDATE SET
             visit_count = site_visitors.visit_count + 1,
             last_seen = CURRENT_TIMESTAMP,
             last_page = EXCLUDED.last_page,
             last_origin = EXCLUDED.last_origin
           RETURNING (xmax = 0) AS is_new_visitor;`,
          [visitorId, page, origin]
        );

        const isNewVisitor = visitorRes.rows[0]?.is_new_visitor ? 1 : 0;

        const statsRes = await pool.query(
          `UPDATE site_analytics
           SET
             total_views = total_views + 1,
             unique_visitors = unique_visitors + $1,
             today_views = CASE WHEN today_date = $2 THEN today_views + 1 ELSE 1 END,
             today_date = $2,
             last_visited_at = CURRENT_TIMESTAMP,
             last_page = $3,
             last_origin = $4
           WHERE id = 'main'
           RETURNING total_views, unique_visitors, today_views, today_date, last_visited_at, last_page;`,
          [isNewVisitor, todayIst, page, origin]
        );

        if (statsRes.rows[0]) {
          const mapped = this.mapRow(statsRes.rows[0]);
          this.inMemoryStats = { ...mapped };
          invalidateCache(ANALYTICS_CACHE_KEY);
          setCached(ANALYTICS_CACHE_KEY, mapped, ANALYTICS_CACHE_TTL_MS);
          return mapped;
        }
      } catch (err: any) {
        console.warn('Neon DB recordVisit fallback:', err.message);
      }
    }

    // Resilient fallback if Neon DB is unavailable
    if (this.inMemoryStats.todayDate !== todayIst) {
      this.inMemoryStats.todayViews = 0;
      this.inMemoryStats.todayDate = todayIst;
    }
    if (!this.inMemoryVisitors.has(visitorId)) {
      this.inMemoryVisitors.add(visitorId);
      this.inMemoryStats.uniqueVisitors += 1;
    }
    this.inMemoryStats.totalViews += 1;
    this.inMemoryStats.todayViews += 1;
    this.inMemoryStats.lastVisitedAt = new Date().toISOString();
    this.inMemoryStats.lastPage = page;
    this.inMemoryStats.source = 'memory_fallback';

    invalidateCache(ANALYTICS_CACHE_KEY);
    setCached(ANALYTICS_CACHE_KEY, { ...this.inMemoryStats }, ANALYTICS_CACHE_TTL_MS);
    setLocalCollection('site_analytics', { ...this.inMemoryStats });
    return { ...this.inMemoryStats };
  }

  async getVisitStats(forceRefresh = false): Promise<SiteVisitStats> {
    if (!forceRefresh) {
      const cached = getCached<SiteVisitStats>(ANALYTICS_CACHE_KEY);
      if (cached) return cached;
    }

    if (isDatabaseConnected()) {
      try {
        await this.ensureTables();
        const res = await pool.query(
          `SELECT total_views, unique_visitors, today_views, today_date, last_visited_at, last_page
           FROM site_analytics
           WHERE id = 'main'
           LIMIT 1;`
        );
        if (res.rows[0]) {
          const mapped = this.mapRow(res.rows[0]);
          this.inMemoryStats = { ...mapped };
          setCached(ANALYTICS_CACHE_KEY, mapped, ANALYTICS_CACHE_TTL_MS);
          return mapped;
        }
      } catch (err: any) {
        console.warn('Neon DB getVisitStats fallback:', err.message);
      }
    }
    const stored = getLocalCollection('site_analytics', this.inMemoryStats);
    this.inMemoryStats = { ...stored };

    const todayIst = getIstDate();
    if (this.inMemoryStats.todayDate !== todayIst) {
      this.inMemoryStats.todayViews = 0;
      this.inMemoryStats.todayDate = todayIst;
    }
    return { ...this.inMemoryStats };
  }
}

export default new AnalyticsService();
