-- =============================================
-- Tarsk Database Schema
-- Run this in Supabase SQL Editor before seed.sql
-- =============================================

-- Tables

CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  title VARCHAR NOT NULL,
  description TEXT,
  status VARCHAR CHECK (status IN ('assigned', 'in_progress', 'completed')),
  due_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE task_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  name VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE task_group_membership (
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  group_id UUID REFERENCES task_groups(id) ON DELETE CASCADE,
  PRIMARY KEY (task_id, group_id)
);

CREATE TABLE meetings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  title VARCHAR NOT NULL,
  description TEXT,
  meeting_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes

CREATE INDEX idx_tasks_user_id ON tasks (user_id);
CREATE INDEX idx_tasks_status ON tasks (status);
CREATE INDEX idx_tasks_due_date ON tasks (due_date);
CREATE INDEX idx_task_groups_user_id ON task_groups (user_id);
CREATE INDEX idx_task_group_membership_task_id ON task_group_membership (task_id);
CREATE INDEX idx_task_group_membership_group_id ON task_group_membership (group_id);
CREATE INDEX idx_meetings_user_id ON meetings (user_id);
CREATE INDEX idx_meetings_date ON meetings (meeting_date);
