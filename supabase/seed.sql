-- ============================================================================
-- South Point Academy — sample seed data (optional)
-- Run AFTER schema.sql to populate the site with realistic demo content.
-- ============================================================================

-- Teachers ------------------------------------------------------------------
insert into public.teachers (name, photo, qualification, experience, subject, bio, display_order)
values
  ('Dr. Anjali Sharma', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400', 'Ph.D. in Education, M.A. English', '18 years', 'English & Literature', 'Head of the languages department with a passion for nurturing confident communicators.', 1),
  ('Mr. Rajesh Verma', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400', 'M.Sc. Mathematics, B.Ed.', '15 years', 'Mathematics', 'Believes every child can love maths with the right guidance.', 2),
  ('Mrs. Priya Das', 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=400', 'M.Sc. Physics, B.Ed.', '12 years', 'Physics', 'Makes science come alive through hands-on experiments.', 3),
  ('Mr. Sourav Ghosh', 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400', 'M.A. History, B.Ed.', '10 years', 'Social Studies', 'Connects history to the world students live in today.', 4),
  ('Ms. Neha Roy', 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400', 'M.Sc. Computer Science', '8 years', 'Computer Science', 'Coding mentor preparing students for a digital future.', 5),
  ('Mrs. Kavita Singh', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400', 'M.A. Fine Arts', '14 years', 'Arts & Crafts', 'Encourages creativity and self-expression in every learner.', 6)
on conflict do nothing;

-- Events --------------------------------------------------------------------
insert into public.events (title, slug, description, image, location, event_date)
values
  ('Annual Sports Day 2026', 'annual-sports-day-2026', 'A celebration of athleticism, teamwork and school spirit with track events, team games and prize distribution.', 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800', 'School Playground', '2026-08-15'),
  ('Science & Innovation Fair', 'science-innovation-fair', 'Students showcase working models, robotics projects and experiments across all grades.', 'https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=800', 'Main Auditorium', '2026-09-05'),
  ('Annual Cultural Fest — Spandan', 'annual-cultural-fest-spandan', 'An evening of music, dance, drama and art celebrating our diverse student talent.', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800', 'Open Air Theatre', '2026-12-20'),
  ('Independence Day Celebration', 'independence-day-celebration', 'Flag hoisting, patriotic performances and a march past by our scouts and guides.', 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800', 'School Grounds', '2025-08-15')
on conflict (slug) do nothing;

-- News ----------------------------------------------------------------------
insert into public.news (title, slug, content, excerpt, featured_image, is_notice)
values
  ('SPA Students Shine in State Mathematics Olympiad', 'spa-students-shine-state-maths-olympiad', 'We are proud to announce that five students from South Point Academy secured top ranks in the State Mathematics Olympiad 2026. Their dedication and the guidance of our faculty made this achievement possible. The school congratulates the winners and their families.', 'Five students secured top ranks in the State Mathematics Olympiad 2026.', 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800', false),
  ('New Smart Classrooms Inaugurated', 'new-smart-classrooms-inaugurated', 'South Point Academy has upgraded 20 classrooms with interactive smart boards, high-speed internet and modern audio-visual systems to enhance the learning experience for all students.', 'Twenty classrooms upgraded with interactive smart boards and AV systems.', 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800', false),
  ('Admissions Open for Academic Session 2026-27', 'admissions-open-2026-27', 'Admissions for the 2026-27 academic session are now open for Nursery to Class 11. Parents are requested to complete the online admission form and submit the required documents. Limited seats available.', 'Admissions for 2026-27 are now open for Nursery to Class 11.', 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800', true),
  ('Half-Yearly Examination Schedule Released', 'half-yearly-exam-schedule', 'The half-yearly examination schedule for all classes has been published on the notice board and shared with parents via the school app. Please review the timetable carefully.', 'Half-yearly examination timetable is now available.', 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800', true)
on conflict (slug) do nothing;

-- Gallery -------------------------------------------------------------------
insert into public.gallery (title, image_url, category)
values
  ('Modern Campus Building', 'https://images.unsplash.com/photo-1562774053-701939374585?w=800', 'Campus'),
  ('Well-stocked Library', 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800', 'Campus'),
  ('Annual Day Performance', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800', 'Cultural'),
  ('Inter-house Football Match', 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800', 'Sports'),
  ('Science Laboratory', 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800', 'Classroom'),
  ('Award Ceremony', 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800', 'Achievements'),
  ('Art & Craft Exhibition', 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800', 'Cultural'),
  ('Athletics Meet', 'https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=800', 'Sports')
on conflict do nothing;
