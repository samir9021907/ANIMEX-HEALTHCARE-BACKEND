import { pool } from '../config/db';
import { PRODUCTS, DEALERS, BLOGS, CERTIFICATES, DISEASES, PRODUCT_REVIEWS, COMPANY_DETAILS } from '../data/seedData';
import { hashPassword } from '../utils/password.util';

export const initNeonDatabase = async (): Promise<void> => {
  console.log('⚡ Checking & Initializing Neon Cloud PostgreSQL Tables...');
  let client;
  try {
    client = await pool.connect();

    // 1. Products Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS products (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL,
        sku VARCHAR(100) NOT NULL,
        category VARCHAR(100) NOT NULL,
        summary TEXT,
        description TEXT,
        target_animals TEXT[],
        is_featured BOOLEAN DEFAULT false,
        is_bestseller BOOLEAN DEFAULT false,
        image TEXT,
        variants TEXT[],
        benefits TEXT[],
        ingredients JSONB,
        dosage TEXT,
        diseases TEXT[],
        mrp VARCHAR(120) DEFAULT '',
        storage_info TEXT DEFAULT '',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    await client.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS mrp VARCHAR(120) DEFAULT '';`);
    await client.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS storage_info TEXT DEFAULT '';`);
    await client.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS sub_category VARCHAR(120) DEFAULT '';`);
    await client.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS images JSONB DEFAULT '[]'::jsonb;`);
    await client.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS variant_mrps JSONB DEFAULT '{}'::jsonb;`);
    await client.query(`ALTER TABLE products ADD COLUMN IF NOT EXISTS video_url TEXT DEFAULT '';`);

    // 2. Dealers Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS dealers (
        id VARCHAR(50) PRIMARY KEY,
        firm_name VARCHAR(255) NOT NULL,
        contact_name VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        email VARCHAR(100),
        district VARCHAR(100) NOT NULL,
        state VARCHAR(100) NOT NULL,
        address TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'APPROVED',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 3. Enquiries Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS enquiries (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        email VARCHAR(100),
        district VARCHAR(100),
        state VARCHAR(100),
        subject VARCHAR(255),
        message TEXT,
        product_id VARCHAR(50),
        status VARCHAR(50) DEFAULT 'PENDING',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 4. Blogs Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS blogs (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL,
        excerpt TEXT,
        content TEXT,
        cover_image TEXT,
        category VARCHAR(100),
        date VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 5. Certificates Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS certificates (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        issued_by VARCHAR(255) NOT NULL,
        image_url TEXT NOT NULL
      );
    `);

    // 5b. Company Settings & About Us Content Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS company_settings (
        id VARCHAR(50) PRIMARY KEY,
        settings JSONB NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 6. Diseases / Veterinary Solutions Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS diseases (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) NOT NULL,
        summary TEXT,
        symptoms TEXT,
        category VARCHAR(100),
        target_animals TEXT[],
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 7. Website Visit Analytics Tables
    await client.query(`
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
    await client.query(`
      CREATE TABLE IF NOT EXISTS site_visitors (
        visitor_id VARCHAR(120) PRIMARY KEY,
        first_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        visit_count INT NOT NULL DEFAULT 1,
        last_page VARCHAR(120) DEFAULT '#/home',
        last_origin VARCHAR(255) DEFAULT ''
      );
    `);
    await client.query(
      `INSERT INTO site_analytics (id, total_views, unique_visitors, today_views, today_date)
       VALUES ('main', 0, 0, 0, '')
       ON CONFLICT (id) DO NOTHING;`
    );

    // 8. Portal Users Table (Real Auth & Role-Based Access)
    await client.query(`
      CREATE TABLE IF NOT EXISTS portal_users (
        id VARCHAR(60) PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL,
        phone VARCHAR(30) DEFAULT '',
        password_hash TEXT NOT NULL,
        role VARCHAR(100) NOT NULL DEFAULT 'ADMIN',
        allowed_tabs TEXT[] NOT NULL DEFAULT ARRAY['overview'],
        is_owner BOOLEAN NOT NULL DEFAULT false,
        active BOOLEAN NOT NULL DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const usersCountRes = await client.query('SELECT COUNT(*) FROM portal_users');
    if (parseInt(usersCountRes.rows[0].count, 10) === 0) {
      const defaultPassHash = hashPassword(process.env.DEFAULT_ADMIN_PASSWORD || 'admin123');
      await client.query(
        `INSERT INTO portal_users (id, name, email, phone, password_hash, role, allowed_tabs, is_owner, active)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (id) DO NOTHING;`,
        [
          'usr-owner-1',
          'Karan Rahane & Pratik Rahane',
          'admin@animexhealth.com',
          '8999323908',
          defaultPassHash,
          'ADMIN',
          ['ALL'],
          true,
          true,
        ]
      );
      console.log('✅ Seeded default ADMIN account in Neon PostgreSQL!');
    }

    // 9. Product Reviews & Ratings Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS product_reviews (
        id VARCHAR(60) PRIMARY KEY,
        product_id VARCHAR(60) NOT NULL,
        reviewer_name VARCHAR(150) NOT NULL,
        location VARCHAR(150) DEFAULT '',
        animal_type VARCHAR(120) DEFAULT '',
        rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
        comment TEXT NOT NULL,
        verified BOOLEAN NOT NULL DEFAULT false,
        status VARCHAR(30) NOT NULL DEFAULT 'APPROVED',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const revCountRes = await client.query('SELECT COUNT(*) FROM product_reviews');
    if (parseInt(revCountRes.rows[0].count, 10) === 0) {
      for (const rev of PRODUCT_REVIEWS) {
        await client.query(
          `INSERT INTO product_reviews (id, product_id, reviewer_name, location, animal_type, rating, comment, verified, status)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
           ON CONFLICT (id) DO NOTHING;`,
          [rev.id, rev.productId, rev.reviewerName, rev.location, rev.animalType, rev.rating, rev.comment, rev.verified, rev.status]
        );
      }
      console.log(`✅ Seeded ${PRODUCT_REVIEWS.length} product reviews to Neon PostgreSQL!`);
    }

    // 10. Company Settings Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS company_settings (
        id VARCHAR(50) PRIMARY KEY,
        settings JSONB NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    await client.query(
      `INSERT INTO company_settings (id, settings)
       VALUES ('main', $1)
       ON CONFLICT (id) DO NOTHING;`,
      [JSON.stringify(COMPANY_DETAILS)]
    );

    // 11. Quotations Table
    await client.query(`
      CREATE TABLE IF NOT EXISTS quotations (
        id VARCHAR(80) PRIMARY KEY,
        quotation_no VARCHAR(80) NOT NULL,
        status VARCHAR(40) NOT NULL DEFAULT 'SENT',
        data JSONB NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 12. Customer Accounts Table (Farmers, Veterinarians, Dealers)
    await client.query(`
      CREATE TABLE IF NOT EXISTS customer_users (
        id VARCHAR(80) PRIMARY KEY,
        full_name VARCHAR(150) NOT NULL,
        phone VARCHAR(30) UNIQUE NOT NULL,
        email VARCHAR(150) DEFAULT '',
        district VARCHAR(120) DEFAULT '',
        role VARCHAR(80) NOT NULL DEFAULT 'CUSTOMER',
        password_hash TEXT NOT NULL,
        avatar_url TEXT DEFAULT '',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 13. Orders Table (Customer & Admin Orders)
    await client.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id VARCHAR(80) PRIMARY KEY,
        order_no VARCHAR(80) NOT NULL,
        customer_id VARCHAR(80) NOT NULL,
        customer_name VARCHAR(150) NOT NULL,
        customer_phone VARCHAR(30) DEFAULT '',
        customer_email VARCHAR(150) DEFAULT '',
        shipping_address TEXT DEFAULT '',
        district VARCHAR(120) DEFAULT '',
        state VARCHAR(120) DEFAULT '',
        items JSONB NOT NULL DEFAULT '[]'::jsonb,
        total_amount DOUBLE PRECISION NOT NULL DEFAULT 0,
        notes TEXT DEFAULT '',
        status VARCHAR(40) NOT NULL DEFAULT 'PENDING',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Check if products need seeding, multi-angle sync, or veterinary monograph enrichment
    const prodCountRes = await client.query('SELECT COUNT(*) FROM products');
    const prodCount = parseInt(prodCountRes.rows[0].count, 10);
    const missingAnglesRes = await client.query(
      "SELECT COUNT(*) FROM products WHERE COALESCE(sub_category, '') = '' OR images IS NULL OR jsonb_array_length(images) < 5 OR COALESCE(array_length(benefits, 1), 0) < 6 OR mrp ILIKE '%MRP%'"
    );
    const needsCatalogV2Sync = prodCount < PRODUCTS.length || parseInt(missingAnglesRes.rows[0].count, 10) > 0;

    if (prodCount === 0 || needsCatalogV2Sync) {
      console.log('🌾 Syncing veterinary catalog, monograph details & studio images into Neon DB products table...');
      for (const prod of PRODUCTS) {
        await client.query(`
          INSERT INTO products (id, title, slug, sku, category, sub_category, summary, description, target_animals, is_featured, is_bestseller, image, images, video_url, variants, variant_mrps, benefits, ingredients, dosage, diseases, mrp, storage_info)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22)
          ON CONFLICT (id) DO UPDATE SET
            sub_category = COALESCE(NULLIF(products.sub_category, ''), EXCLUDED.sub_category),
            image = CASE WHEN COALESCE(products.sub_category, '') = '' THEN EXCLUDED.image ELSE products.image END,
            images = CASE WHEN products.images IS NULL OR jsonb_array_length(products.images) < 5 THEN EXCLUDED.images ELSE products.images END,
            variant_mrps = CASE WHEN products.variant_mrps IS NULL OR products.variant_mrps = '{}'::jsonb THEN EXCLUDED.variant_mrps ELSE products.variant_mrps END,
            video_url = COALESCE(NULLIF(products.video_url, ''), EXCLUDED.video_url),
            description = CASE WHEN COALESCE(array_length(products.benefits, 1), 0) < 6 THEN EXCLUDED.description ELSE products.description END,
            benefits = CASE WHEN COALESCE(array_length(products.benefits, 1), 0) < 6 THEN EXCLUDED.benefits ELSE products.benefits END,
            ingredients = CASE WHEN COALESCE(array_length(products.benefits, 1), 0) < 6 THEN EXCLUDED.ingredients ELSE products.ingredients END,
            dosage = CASE WHEN COALESCE(array_length(products.benefits, 1), 0) < 6 THEN EXCLUDED.dosage ELSE products.dosage END,
            diseases = CASE WHEN COALESCE(array_length(products.diseases, 1), 0) = 0 OR COALESCE(array_length(products.benefits, 1), 0) < 6 THEN EXCLUDED.diseases ELSE products.diseases END,
            mrp = CASE WHEN products.mrp ILIKE '%MRP%' OR COALESCE(products.mrp, '') = '' THEN EXCLUDED.mrp ELSE products.mrp END;
        `, [
          prod.id,
          prod.title,
          prod.slug,
          prod.sku,
          prod.category,
          (prod as any).subCategory || '',
          prod.summary,
          prod.description,
          prod.targetAnimals,
          prod.isFeatured || false,
          prod.isBestSeller || false,
          prod.image,
          JSON.stringify((prod as any).images || [prod.image]),
          (prod as any).videoUrl || '',
          prod.variants,
          JSON.stringify((prod as any).variantMrps || {}),
          prod.benefits,
          JSON.stringify(prod.ingredients),
          prod.dosage,
          prod.diseases || [],
          prod.mrp || '',
          prod.storageInfo || ''
        ]);
      }
      console.log(`✅ Synced ${PRODUCTS.length} products cleanly in Neon PostgreSQL!`);
    }

    // Check dealers seeding
    const dealerCountRes = await client.query('SELECT COUNT(*) FROM dealers');
    if (parseInt(dealerCountRes.rows[0].count, 10) === 0) {
      for (const dlr of DEALERS) {
        await client.query(`
          INSERT INTO dealers (id, firm_name, contact_name, phone, email, district, state, address, status)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
          ON CONFLICT (id) DO NOTHING;
        `, [
          dlr.id,
          dlr.firmName,
          dlr.contactName,
          dlr.phone,
          dlr.email,
          dlr.district,
          dlr.state,
          dlr.address,
          dlr.status
        ]);
      }
      console.log(`✅ Seeded ${DEALERS.length} dealers to Neon PostgreSQL!`);
    }

    // Check blogs seeding (sync any new veterinary knowledge articles & refreshed cow/buffalo covers cleanly)
    const blogCountRes = await client.query('SELECT COUNT(*) FROM blogs');
    const oldCowCoverRes = await client.query(
      "SELECT COUNT(*) FROM blogs WHERE (id = 'blog-4' AND cover_image = '/images/animals/cow.png') OR (id = 'blog-5' AND cover_image = '/images/animals/buffalo.png')"
    );
    if (parseInt(blogCountRes.rows[0].count, 10) < BLOGS.length || parseInt(oldCowCoverRes.rows[0].count, 10) > 0) {
      for (const blog of BLOGS) {
        await client.query(`
          INSERT INTO blogs (id, title, slug, excerpt, content, cover_image, category, date)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
          ON CONFLICT (id) DO UPDATE SET
            cover_image = CASE
              WHEN (blogs.id = 'blog-4' AND blogs.cover_image = '/images/animals/cow.png')
                OR (blogs.id = 'blog-5' AND blogs.cover_image = '/images/animals/buffalo.png')
              THEN EXCLUDED.cover_image
              ELSE blogs.cover_image
            END;
        `, [blog.id, blog.title, blog.slug, blog.excerpt, blog.content, blog.coverImage, blog.category, blog.date]);
      }
      console.log(`✅ Seeded ${BLOGS.length} blogs to Neon PostgreSQL!`);
    }

    // Check certificates seeding
    const certCountRes = await client.query('SELECT COUNT(*) FROM certificates');
    if (parseInt(certCountRes.rows[0].count, 10) === 0) {
      for (const cert of CERTIFICATES) {
        await client.query(`
          INSERT INTO certificates (id, title, issued_by, image_url)
          VALUES ($1, $2, $3, $4)
          ON CONFLICT (id) DO NOTHING;
        `, [cert.id, cert.title, cert.issuedBy, cert.imageUrl]);
      }
      console.log(`✅ Seeded ${CERTIFICATES.length} certificates to Neon PostgreSQL!`);
    }

    // Check diseases seeding (sync any new veterinary solution diseases cleanly)
    const disCountRes = await client.query('SELECT COUNT(*) FROM diseases');
    if (parseInt(disCountRes.rows[0].count, 10) < DISEASES.length) {
      for (const dis of DISEASES) {
        await client.query(`
          INSERT INTO diseases (id, name, slug, summary, symptoms, category, target_animals)
          VALUES ($1, $2, $3, $4, $5, $6, $7)
          ON CONFLICT (id) DO NOTHING;
        `, [dis.id, dis.name, dis.slug, dis.summary, dis.symptoms, dis.category, dis.targetAnimals]);
      }
      console.log(`✅ Seeded ${DISEASES.length} diseases to Neon PostgreSQL!`);
    }

    console.log('🚀 Neon Database Schema & Tables Verified & Ready!');
  } catch (error: any) {
    console.warn('⚠️ Auto-schema init note:', error.message);
  } finally {
    if (client) {
      client.release();
    }
  }
};

if (process.argv[1] && (process.argv[1].includes('db.init') || process.argv[1].endsWith('db.init.ts'))) {
  initNeonDatabase()
    .then(() => {
      console.log('Done!');
      process.exit(0);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

