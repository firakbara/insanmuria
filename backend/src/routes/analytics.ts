import { Router } from 'express';
import { query } from '../lib/db';

const router = Router();

// Track event endpoint
router.post('/event', async (req, res) => {
  try {
    const { 
      eventType, 
      eventName, 
      sessionId, 
      userId, 
      pageUrl, 
      referrer, 
      deviceType, 
      browser, 
      os, 
      location, 
      data 
    } = req.body;
    
    // Validation
    if (!eventType || !eventName || !sessionId) {
      return res.status(400).json({ 
        success: false, 
        error: 'Missing required fields: eventType, eventName, sessionId' 
      });
    }
    
    // Insert event
    const result = await query(
      `INSERT INTO page_events 
       (event_type, event_name, session_id, user_id, page_url, referrer, device_type, browser, os, location, data)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) 
       RETURNING id`,
      [
        eventType, 
        eventName, 
        sessionId, 
        userId || null, 
        pageUrl || null, 
        referrer || null, 
        deviceType || null, 
        browser || null, 
        os || null, 
        location || null, 
        JSON.stringify(data || {})
      ]
    );
    
    res.json({ 
      success: true, 
      eventId: result.rows[0].id 
    });
  } catch (err) {
    console.error('Analytics error:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
});

// Create or update session
router.post('/session', async (req, res) => {
  try {
    const {
      sessionId,
      userId,
      deviceType,
      browser,
      os,
      ipAddress,
      location,
      entryPage
    } = req.body;
    
    if (!sessionId) {
      return res.status(400).json({
        success: false,
        error: 'Missing required field: sessionId'
      });
    }
    
    // Check if session exists
    const existingSession = await query(
      'SELECT id FROM user_sessions WHERE session_id = $1',
      [sessionId]
    );
    
    if (existingSession.rows.length > 0) {
      // Update existing session
      await query(
        `UPDATE user_sessions 
         SET pages_visited = pages_visited + 1,
             ended_at = CURRENT_TIMESTAMP
         WHERE session_id = $1`,
        [sessionId]
      );
      
      res.json({
        success: true,
        sessionId,
        action: 'updated'
      });
    } else {
      // Create new session
      await query(
        `INSERT INTO user_sessions 
         (session_id, user_id, device_type, browser, os, ip_address, location, entry_page)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          sessionId,
          userId || null,
          deviceType || null,
          browser || null,
          os || null,
          ipAddress || null,
          location || null,
          entryPage || null
        ]
      );
      
      res.json({
        success: true,
        sessionId,
        action: 'created'
      });
    }
  } catch (err) {
    console.error('Session error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

export default router;
