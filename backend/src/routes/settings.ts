import { Router } from 'express';
import { query } from '../lib/db';

const router = Router();

// Get site settings
router.get('/', async (req, res) => {
  try {
    const result = await query('SELECT * FROM site_settings LIMIT 1');
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Settings not found'
      });
    }
    
    res.json({
      success: true,
      settings: result.rows[0]
    });
  } catch (err) {
    console.error('Settings error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

export default router;
