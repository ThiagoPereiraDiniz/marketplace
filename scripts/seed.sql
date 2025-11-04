-- Seed script for initial data
-- Run this after your first migration

-- Insert sample users (passwords are hashed 'password123')
INSERT INTO "User" (id, name, email, password, role, "createdAt", "updatedAt")
VALUES 
  ('user1', 'John Seller', 'seller@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIq.Ejwu', 'SELLER', NOW(), NOW()),
  ('user2', 'Jane Buyer', 'buyer@example.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIq.Ejwu', 'CUSTOMER', NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

-- Insert sample products
INSERT INTO "Product" (id, title, slug, description, "priceCents", images, inventory, category, "sellerId", "createdAt", "updatedAt")
VALUES 
  ('prod1', 'Premium UI Kit', 'premium-ui-kit', 'A comprehensive UI kit with 100+ components for modern web applications.', 4999, ARRAY['https://placeholder.svg?height=400&width=600&query=ui+kit'], 50, 'Design', 'user1', NOW(), NOW()),
  ('prod2', 'React Template Bundle', 'react-template-bundle', 'Professional React templates for landing pages, dashboards, and more.', 7999, ARRAY['https://placeholder.svg?height=400&width=600&query=react+templates'], 30, 'Templates', 'user1', NOW(), NOW()),
  ('prod3', 'Icon Pack Pro', 'icon-pack-pro', '500+ premium icons in SVG format for your projects.', 2999, ARRAY['https://placeholder.svg?height=400&width=600&query=icon+pack'], 100, 'Design', 'user1', NOW(), NOW())
ON CONFLICT (slug) DO NOTHING;
