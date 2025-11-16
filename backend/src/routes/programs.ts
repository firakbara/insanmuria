import { Router } from 'express';
import { query } from '../lib/db';

const router = Router();

// Get all programs
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    
    let sql = 'SELECT * FROM programs WHERE 1=1';
    const params: any[] = [];
    
    if (category) {
      sql += ' AND category = $1';
      params.push(category);
    }
    
    sql += ' ORDER BY display_order ASC';
    
    const result = await query(sql, params.length > 0 ? params : undefined);
    
    res.json({
      success: true,
      programs: result.rows
    });
  } catch (err) {
    console.error('Programs error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get single program
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await query(
      'SELECT * FROM programs WHERE id = $1',
      [id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Program not found'
      });
    }
    
    res.json({
      success: true,
      program: result.rows[0]
    });
  } catch (err) {
    console.error('Program error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

export default router;
