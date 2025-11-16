-- YIMBP Landing Page Database Schema
-- Generated: November 16, 2025

-- Site Settings Table
CREATE TABLE site_settings (
  id SERIAL PRIMARY KEY,
  site_name VARCHAR(255) DEFAULT 'Yayasan Insan Muria Bakti Pertiwi',
  description TEXT,
  logo_url VARCHAR(500),
  primary_color VARCHAR(7) DEFAULT '#2D6A4F',
  secondary_color VARCHAR(7) DEFAULT '#52B788',
  whatsapp_1 VARCHAR(20) DEFAULT '081328588004',
  whatsapp_2 VARCHAR(20) DEFAULT '085228109222',
  phone VARCHAR(20) DEFAULT '02912918473',
  email VARCHAR(255) DEFAULT 'insanmuria@gmail.com',
  address TEXT,
  bank_name VARCHAR(100) DEFAULT 'BRI',
  bank_account_name VARCHAR(255) DEFAULT 'Yayasan Insan Muria Bakti Pertiwi',
  bank_account_number VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Analytics Events Table
CREATE TABLE page_events (
  id SERIAL PRIMARY KEY,
  event_type VARCHAR(100),
  event_name VARCHAR(255),
  user_id VARCHAR(100),
  session_id VARCHAR(100),
  page_url VARCHAR(500),
  referrer VARCHAR(500),
  device_type VARCHAR(50),
  browser VARCHAR(100),
  os VARCHAR(100),
  location VARCHAR(100),
  data JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Sessions Table
CREATE TABLE user_sessions (
  id SERIAL PRIMARY KEY,
  session_id VARCHAR(100) UNIQUE NOT NULL,
  user_id VARCHAR(100),
  device_type VARCHAR(50),
  browser VARCHAR(100),
  os VARCHAR(100),
  ip_address VARCHAR(45),
  location VARCHAR(100),
  entry_page VARCHAR(500),
  exit_page VARCHAR(500),
  pages_visited INTEGER DEFAULT 1,
  duration_seconds INTEGER,
  whatsapp_clicked BOOLEAN DEFAULT false,
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ended_at TIMESTAMP
);

-- Programs Table
CREATE TABLE programs (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  image_url VARCHAR(500),
  impact TEXT,
  is_featured BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Gallery Images Table
CREATE TABLE gallery_images (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  image_url VARCHAR(500),
  category VARCHAR(100),
  display_order INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Testimonials Table
CREATE TABLE testimonials (
  id SERIAL PRIMARY KEY,
  author_name VARCHAR(255),
  author_title VARCHAR(255),
  author_photo_url VARCHAR(500),
  testimonial_text TEXT,
  is_featured BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  approved_at TIMESTAMP
);

-- Contact Messages Table (for future use)
CREATE TABLE contact_messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(20),
  message TEXT,
  source VARCHAR(100),
  ip_address VARCHAR(45),
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read_at TIMESTAMP,
  status VARCHAR(20) DEFAULT 'new'
);

-- Indexes for performance
CREATE INDEX idx_page_events_session_id ON page_events(session_id);
CREATE INDEX idx_page_events_event_type ON page_events(event_type);
CREATE INDEX idx_page_events_created_at ON page_events(created_at DESC);
CREATE INDEX idx_user_sessions_session_id ON user_sessions(session_id);
CREATE INDEX idx_user_sessions_started_at ON user_sessions(started_at DESC);
CREATE INDEX idx_programs_category ON programs(category);
CREATE INDEX idx_programs_featured ON programs(is_featured);
CREATE INDEX idx_gallery_category ON gallery_images(category);
CREATE INDEX idx_testimonials_featured ON testimonials(is_featured);
CREATE INDEX idx_contact_status ON contact_messages(status);

-- Success message
SELECT 'Database schema created successfully!' AS message;
