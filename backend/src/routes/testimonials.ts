import { Router } from 'express';
import { query } from '../lib/db';

const router = Router();

// Get all testimonials
router.get('/', async (req, res) => {
  try {
    const { featured } = req.query;
    
    let sql = 'SELECT * FROM testimonials WHERE 1=1';
    const params: any[] = [];
    
    if (featured === 'true') {
      sql += ' AND is_featured = true';
    }
    
    sql += ' ORDER BY display_order ASC';
    
    const result = await query(sql);
    
    res.json({
      success: true,
      testimonials: result.rows
    });
  } catch (err) {
    console.error('Testimonials error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

export default router;
