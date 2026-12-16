import { pool } from '../config/db';
import { PRODUCTS, DEALERS, BLOGS, CERTIFICATES, DISEASES } from '../data/seedData';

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
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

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

    // Check if products need seeding
    const prodCountRes = await client.query('SELECT COUNT(*) FROM products');
    const prodCount = parseInt(prodCountRes.rows[0].count, 10);

    if (prodCount === 0) {
      console.log('🌾 Seeding initial veterinary catalog into Neon DB products table...');
      for (const prod of PRODUCTS) {
        await client.query(`
          INSERT INTO products (id, title, slug, sku, category, summary, description, target_animals, is_featured, is_bestseller, image, variants, benefits, ingredients, dosage, diseases)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
          ON CONFLICT (id) DO NOTHING;
        `, [
          prod.id,
          prod.title,
          prod.slug,
          prod.sku,
          prod.category,
          prod.summary,
          prod.description,
          prod.targetAnimals,
          prod.isFeatured || false,
          prod.isBestSeller || false,
          prod.image,
          prod.variants,
          prod.benefits,
          JSON.stringify(prod.ingredients),
          prod.dosage,
          prod.diseases || []
        ]);
      }
      console.log(`✅ Seeded ${PRODUCTS.length} products to Neon PostgreSQL!`);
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

    // Check blogs seeding
    const blogCountRes = await client.query('SELECT COUNT(*) FROM blogs');
    if (parseInt(blogCountRes.rows[0].count, 10) === 0) {
      for (const blog of BLOGS) {
        await client.query(`
          INSERT INTO blogs (id, title, slug, excerpt, content, cover_image, category, date)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
          ON CONFLICT (id) DO NOTHING;
        `, [
          blog.id,
          blog.title,
          blog.slug,
          blog.excerpt,
          blog.content,
          blog.coverImage,
          blog.category,
          blog.date
        ]);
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

    // Check diseases seeding
    const disCountRes = await client.query('SELECT COUNT(*) FROM diseases');
    if (parseInt(disCountRes.rows[0].count, 10) === 0) {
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

