import { query } from './lib/db';

async function testConnection() {
  try {
    console.log('🔍 Testing database connection...');
    
    // Test basic connection
    const timeResult = await query('SELECT NOW()');
    console.log('✅ Database connected:', timeResult.rows[0].now);
    
    // Check if tables exist
    const tablesResult = await query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);
    
    console.log('📋 Tables found:');
    tablesResult.rows.forEach(row => {
      console.log(`  - ${row.table_name}`);
    });
    
    // Check programs count
    const programsResult = await query('SELECT COUNT(*) FROM programs');
    console.log(`✅ Programs in database: ${programsResult.rows[0].count}`);
    
    // Check testimonials count
    const testimonialsResult = await query('SELECT COUNT(*) FROM testimonials');
    console.log(`✅ Testimonials in database: ${testimonialsResult.rows[0].count}`);
    
    console.log('✅ Database test completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Database test failed:', err);
    process.exit(1);
  }
}

testConnection();
