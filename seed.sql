-- =============================================
-- Tarsk Seed Data
-- Run this in Supabase SQL Editor after schema.sql
-- Replace the user_id values with your own user UUID
-- from the Supabase Authentication dashboard
-- =============================================

-- Users
INSERT INTO users (id, email, created_at)
VALUES
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'testuser@email.com', '2023-06-01 09:00:00'),
  ('8f1d8ba6-1c8e-4b2f-9d5e-983a4c2d1f6a', 'admin@email.com', '2023-06-02 10:00:00'),
  ('5e7f1c9b-4d2a-4c7f-b8e1-567d8e9c3d1f', 'hod@email.com', '2023-06-03 11:00:00');

-- Tasks (30 records, assigned to testuser)
INSERT INTO tasks (id, user_id, title, description, status, due_date, created_at, updated_at)
VALUES
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Calibrate GT-1 pressure transmitter', 'Calibrate PT-101 in GT-1 Boiler Room', 'assigned', '2023-06-15 09:00:00', '2023-06-01 10:00:00', '2023-06-01 10:00:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Develop GT-2 PLC program', 'Create new PLC program for GT-2 Turbine Control', 'assigned', '2023-07-10 14:00:00', '2023-06-05 11:30:00', '2023-06-05 11:30:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Troubleshoot GT-3 DCS issue', 'Investigate intermittent fault in GT-3 DCS', 'assigned', '2023-06-20 16:00:00', '2023-06-10 09:15:00', '2023-06-10 09:15:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Replace GT-4 thermocouple', 'Replace faulty thermocouple in GT-4 exhaust', 'assigned', '2023-06-18 11:00:00', '2023-06-12 14:45:00', '2023-06-12 14:45:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Upgrade GT-5 HMI software', 'Install and configure new HMI software for GT-5', 'assigned', '2023-08-01 08:00:00', '2023-06-20 13:20:00', '2023-06-20 13:20:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Perform GT-6 preventive maintenance', 'Conduct routine PM on GT-6 as per schedule', 'assigned', '2023-07-15 10:00:00', '2023-06-25 16:10:00', '2023-06-25 16:10:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Optimize GT-1 combustion settings', 'Fine-tune GT-1 combustion for improved efficiency', 'assigned', '2023-09-01 13:00:00', '2023-07-01 09:30:00', '2023-07-01 09:30:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Train staff on new DCS', 'Conduct training on newly installed DCS for all GTs', 'assigned', '2023-10-01 09:00:00', '2023-07-15 11:00:00', '2023-07-15 11:00:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Calibrate GT-2 flow transmitter', 'Calibrate FT-201 in GT-2 Fuel Gas System', 'assigned', '2023-07-20 14:00:00', '2023-07-05 10:45:00', '2023-07-05 10:45:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Investigate GT-3 vibration issue', 'Troubleshoot high vibration in GT-3 bearings', 'in_progress', '2023-06-25 16:00:00', '2023-06-15 08:30:00', '2023-06-22 11:15:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Replace GT-4 flame scanner', 'Replace faulty flame scanner in GT-4 combustion chamber', 'assigned', '2023-07-02 11:00:00', '2023-06-20 13:00:00', '2023-06-20 13:00:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Develop GT-5 startup sequence', 'Optimize GT-5 startup sequence in PLC', 'assigned', '2023-08-15 08:00:00', '2023-07-10 14:20:00', '2023-07-10 14:20:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Calibrate GT-6 vibration sensors', 'Calibrate vibration sensors on GT-6 bearings', 'assigned', '2023-07-28 10:00:00', '2023-07-15 09:40:00', '2023-07-15 09:40:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Troubleshoot GT-1 trip issue', 'Investigate cause of GT-1 unexpected trip', 'completed', '2023-06-10 13:00:00', '2023-06-05 08:15:00', '2023-06-09 16:30:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Perform GT-2 borescope inspection', 'Conduct borescope inspection on GT-2 hot gas path', 'assigned', '2023-08-10 09:00:00', '2023-07-20 11:00:00', '2023-07-20 11:00:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Update GT-3 HMI graphics', 'Improve GT-3 HMI graphics for better visibility', 'assigned', '2023-09-15 14:00:00', '2023-08-01 10:30:00', '2023-08-01 10:30:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Replace GT-4 fuel gas valve', 'Replace leaking fuel gas valve on GT-4', 'assigned', '2023-07-25 11:00:00', '2023-07-10 13:45:00', '2023-07-10 13:45:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Optimize GT-5 load sharing', 'Improve load sharing between GT-5 and steam turbine', 'assigned', '2023-10-01 08:00:00', '2023-08-15 09:10:00', '2023-08-15 09:10:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Perform GT-6 oil analysis', 'Collect and analyze GT-6 lube oil samples', 'assigned', '2023-08-05 10:00:00', '2023-07-25 14:20:00', '2023-07-25 14:20:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Calibrate GT-1 emissions analyzer', 'Calibrate CEMS for GT-1 stack emissions', 'assigned', '2023-09-10 13:00:00', '2023-08-20 11:30:00', '2023-08-20 11:30:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Troubleshoot GT-2 excitation issue', 'Investigate GT-2 excitation system fault', 'in_progress', '2023-07-15 09:00:00', '2023-07-01 08:45:00', '2023-07-10 16:00:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Update GT-3 PLC firmware', 'Install latest firmware on GT-3 PLC', 'assigned', '2023-10-20 14:00:00', '2023-09-01 13:15:00', '2023-09-01 13:15:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Replace GT-4 air filter', 'Replace clogged air filter on GT-4 inlet', 'assigned', '2023-08-18 11:00:00', '2023-08-01 10:00:00', '2023-08-01 10:00:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Optimize GT-5 ramp rates', 'Adjust GT-5 ramp rates for faster response', 'assigned', '2023-11-01 08:00:00', '2023-09-15 11:40:00', '2023-09-15 11:40:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Perform GT-6 combustion inspection', 'Inspect GT-6 combustion components during outage', 'assigned', '2023-09-20 10:00:00', '2023-08-25 15:30:00', '2023-08-25 15:30:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Calibrate GT-1 speed sensor', 'Calibrate speed sensor on GT-1 rotor', 'completed', '2023-06-05 13:00:00', '2023-05-25 09:20:00', '2023-06-03 11:45:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Troubleshoot GT-2 vibration alarm', 'Investigate high vibration alarm on GT-2', 'completed', '2023-06-20 09:00:00', '2023-06-15 10:10:00', '2023-06-19 14:30:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Update GT-3 DCS graphics', 'Improve GT-3 DCS graphics for better clarity', 'assigned', '2023-11-15 14:00:00', '2023-10-01 11:45:00', '2023-10-01 11:45:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Replace GT-4 igniter', 'Replace faulty igniter on GT-4', 'assigned', '2023-09-02 11:00:00', '2023-08-15 13:30:00', '2023-08-15 13:30:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Optimize GT-5 part-load efficiency', 'Improve GT-5 efficiency at part-load conditions', 'assigned', '2023-12-01 08:00:00', '2023-10-15 14:50:00', '2023-10-15 14:50:00');

-- Task groups
INSERT INTO task_groups (id, user_id, name, created_at, updated_at)
VALUES
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Preventive Maintenance', '2023-06-01 12:00:00', '2023-06-01 12:00:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Corrective Maintenance', '2023-06-02 13:00:00', '2023-06-02 13:00:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'New Installation', '2023-06-03 14:00:00', '2023-06-03 14:00:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Upgrades', '2023-06-04 15:00:00', '2023-06-04 15:00:00'),
  (gen_random_uuid(), '6c878da4-373d-4f3d-aa63-2ec243bade54', 'Training', '2023-06-05 16:00:00', '2023-06-05 16:00:00');

-- Task group memberships
INSERT INTO task_group_membership (task_id, group_id)
VALUES
  ((SELECT id FROM tasks WHERE title = 'Calibrate GT-1 pressure transmitter'), (SELECT id FROM task_groups WHERE name = 'Preventive Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Develop GT-2 PLC program'), (SELECT id FROM task_groups WHERE name = 'New Installation')),
  ((SELECT id FROM tasks WHERE title = 'Troubleshoot GT-3 DCS issue'), (SELECT id FROM task_groups WHERE name = 'Corrective Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Replace GT-4 thermocouple'), (SELECT id FROM task_groups WHERE name = 'Corrective Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Upgrade GT-5 HMI software'), (SELECT id FROM task_groups WHERE name = 'Upgrades')),
  ((SELECT id FROM tasks WHERE title = 'Perform GT-6 preventive maintenance'), (SELECT id FROM task_groups WHERE name = 'Preventive Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Optimize GT-1 combustion settings'), (SELECT id FROM task_groups WHERE name = 'Upgrades')),
  ((SELECT id FROM tasks WHERE title = 'Train staff on new DCS'), (SELECT id FROM task_groups WHERE name = 'Training')),
  ((SELECT id FROM tasks WHERE title = 'Calibrate GT-2 flow transmitter'), (SELECT id FROM task_groups WHERE name = 'Preventive Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Investigate GT-3 vibration issue'), (SELECT id FROM task_groups WHERE name = 'Corrective Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Replace GT-4 flame scanner'), (SELECT id FROM task_groups WHERE name = 'Corrective Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Develop GT-5 startup sequence'), (SELECT id FROM task_groups WHERE name = 'New Installation')),
  ((SELECT id FROM tasks WHERE title = 'Calibrate GT-6 vibration sensors'), (SELECT id FROM task_groups WHERE name = 'Preventive Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Troubleshoot GT-1 trip issue'), (SELECT id FROM task_groups WHERE name = 'Corrective Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Perform GT-2 borescope inspection'), (SELECT id FROM task_groups WHERE name = 'Preventive Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Update GT-3 HMI graphics'), (SELECT id FROM task_groups WHERE name = 'Upgrades')),
  ((SELECT id FROM tasks WHERE title = 'Replace GT-4 fuel gas valve'), (SELECT id FROM task_groups WHERE name = 'Corrective Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Optimize GT-5 load sharing'), (SELECT id FROM task_groups WHERE name = 'Upgrades')),
  ((SELECT id FROM tasks WHERE title = 'Perform GT-6 oil analysis'), (SELECT id FROM task_groups WHERE name = 'Preventive Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Calibrate GT-1 emissions analyzer'), (SELECT id FROM task_groups WHERE name = 'Preventive Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Troubleshoot GT-2 excitation issue'), (SELECT id FROM task_groups WHERE name = 'Corrective Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Update GT-3 PLC firmware'), (SELECT id FROM task_groups WHERE name = 'Upgrades')),
  ((SELECT id FROM tasks WHERE title = 'Replace GT-4 air filter'), (SELECT id FROM task_groups WHERE name = 'Preventive Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Optimize GT-5 ramp rates'), (SELECT id FROM task_groups WHERE name = 'Upgrades')),
  ((SELECT id FROM tasks WHERE title = 'Perform GT-6 combustion inspection'), (SELECT id FROM task_groups WHERE name = 'Preventive Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Calibrate GT-1 speed sensor'), (SELECT id FROM task_groups WHERE name = 'Preventive Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Troubleshoot GT-2 vibration alarm'), (SELECT id FROM task_groups WHERE name = 'Corrective Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Update GT-3 DCS graphics'), (SELECT id FROM task_groups WHERE name = 'Upgrades')),
  ((SELECT id FROM tasks WHERE title = 'Replace GT-4 igniter'), (SELECT id FROM task_groups WHERE name = 'Corrective Maintenance')),
  ((SELECT id FROM tasks WHERE title = 'Optimize GT-5 part-load efficiency'), (SELECT id FROM task_groups WHERE name = 'Upgrades'));

-- Meetings
INSERT INTO meetings (user_id, title, description, meeting_date, start_time, end_time)
VALUES
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'GT-1 Outage Planning', 'Plan upcoming GT-1 major inspection outage', '2026-08-26', '09:00', '10:00'),
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'DCS Migration Review', 'Review progress on DCS migration project', '2026-08-26', '14:00', '15:00'),
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'Safety Briefing', 'Weekly plant safety briefing', '2026-08-27', '08:00', '08:30'),
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'Vendor Call - Siemens', 'Discuss GT-5 PLC spares delivery', '2026-08-27', '11:00', '11:45'),
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'Controls Team Standup', 'Weekly controls team sync', '2026-08-28', '09:00', '09:30'),
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'HMI Design Review', 'Review new HMI screen layouts for GT-3', '2026-08-28', '13:00', '14:30'),
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'GT-4 Trip Investigation', 'Root cause analysis meeting', '2026-08-29', '10:00', '11:00'),
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'Budget Review', 'Q3 maintenance budget review', '2026-08-31', '15:00', '16:00'),
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'PLC Programming Workshop', 'Hands-on session for junior engineers', '2026-09-01', '09:00', '12:00'),
  ('6c878da4-373d-4f3d-aa63-2ec243bade54', 'Plant Manager Briefing', 'Monthly controls status update', '2026-09-02', '10:00', '10:45');
