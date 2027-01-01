-- Starting content. Later the admin page will edit this instead.
INSERT INTO projects (slug, name, tagline, summary, kind, status, stack, repo_url, sort_order) VALUES
('6ixxy', '6ixxy',
 'E-commerce platform for a Toronto retail shop',
 'A TypeScript monorepo where one NestJS API powers the shop''s website and a planned mobile app, so product, price, stock and coupon changes show up everywhere at once.',
 'Client project', 'building',
 '{TypeScript,NestJS,Prisma,PostgreSQL,Next.js,Stripe,AWS S3,Docker}',
 'https://github.com/hooman-abedi/6ixxy', 1),
('staff-builder', 'Staff Builder',
 'Training app where businesses assign lessons and track staff',
 'Businesses upload training videos and documents, organize them into folders, assign them to employees with quizzes, and track who has finished what.',
 'Personal project', 'building',
 '{React,TypeScript,Tailwind CSS,Node.js,Express,PostgreSQL,Vitest}',
 'https://github.com/hooman-abedi/Staff-Builder', 2),
('event-ticket-system', 'Event Ticket System',
 'Browse and buy event tickets, built in ASP.NET Core',
 'An MVC web app for finding events and buying tickets, with organizer and admin roles, and automatic deploys to Azure.',
 'Course project', 'building',
 '{C#,ASP.NET Core MVC,EF Core,PostgreSQL,Azure,xUnit}',
 'https://github.com/hooman-abedi/EventTicketSystem', 3),
('employee-manager', 'Employee Manager',
 'Dockerized React and MongoDB app for managing staff records',
 'Users sign in and manage their own employees: add, edit, delete, search and upload photos. The whole stack runs in Docker Compose.',
 'Course project', 'building',
 '{React,Vite,Express,MongoDB,Docker,Nginx}',
 'https://github.com/hooman-abedi/101570367_comp3123_assignment2', 4);

-- Features, linked to their project by slug so we don't hard-code ids.
INSERT INTO project_features (project_id, title, description, sort_order)
SELECT p.id, f.title, f.description, f.sort_order
FROM (VALUES
  ('6ixxy', 'Storefront and owner admin', 'Shop filters, cart, checkout, order tracking and a 19+ age gate, plus an admin area for products, orders, customers and settings.', 1),
  ('6ixxy', 'Payments confirmed by webhook', 'Stripe test payments where stock only changes after Stripe''s webhook confirms the charge, so abandoned checkouts never hold inventory.', 2),
  ('6ixxy', 'Delivery with ID check', 'Uber Direct dispatches a courier automatically, and the driver checks photo ID at the door.', 3),
  ('6ixxy', 'Hardened and tested API', 'JWT role guards, rate limiting, Helmet and validated input, covered by 47 Jest and Supertest tests.', 4),
  ('staff-builder', 'Role-based REST API', '40+ Express endpoints with JWT login, bcrypt hashing, and middleware that limits each route to admin, employer or employee.', 1),
  ('staff-builder', 'Each company sees only its data', 'PostgreSQL schema built through 12 SQL migrations, with every record tied to its business.', 2),
  ('staff-builder', 'Quizzes and progress tracking', 'Quizzes with passing scores and attempt history, and completion tracking per employee.', 3),
  ('staff-builder', 'Invite links and uploads', 'One-time invite links that expire after 7 days, and file uploads with Multer.', 4),
  ('event-ticket-system', 'Search and filters in LINQ', 'Filter by category, date range and availability, with sorting, all written as LINQ queries.', 1),
  ('event-ticket-system', 'Stops overselling', 'A row-version concurrency check on each event prevents two buyers taking the last ticket.', 2),
  ('event-ticket-system', 'Deploys itself to Azure', 'GitHub Actions builds and deploys to Azure App Service on every push to main.', 3),
  ('event-ticket-system', 'Tested with xUnit and Moq', 'Controller and model tests using EF Core''s in-memory database.', 4),
  ('employee-manager', 'Private records per user', 'JWT and bcrypt login; each user can only reach their own employees.', 1),
  ('employee-manager', 'Full stack in Docker Compose', 'MongoDB, mongo-express, the API, and React served by Nginx, with volumes that keep data and photos.', 2),
  ('employee-manager', 'Search and photo uploads', 'Search employees and upload profile photos from the React front end.', 3)
) AS f(slug, title, description, sort_order)
JOIN projects p ON p.slug = f.slug;