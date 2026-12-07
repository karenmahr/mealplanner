# MealPlanner

MealPlanner is a full-stack recipe catalog and weekly meal-planning application. Authenticated users will be able to discover recipes by ingredient, manage their own recipes, and organize lunch and dinner plans for the week.

## Team members

Replace the placeholders before submitting Week 03.

- [ ] **Member 1:** `Erandy Ramirez`
- [ ] **Member 2:** `Nestor Rivera`
- [ ] **Member 3:** `Andrew Parry`
- [ ] **Member 4:** `Karen Mahr`

## Technology stack

- Next.js with App Router
- TypeScript
- Tailwind CSS
- Neon PostgreSQL
- Neon serverless driver with parameterized SQL queries
- Versioned SQL migrations (no ORM)
- Clerk authentication
- Vercel deployment

## Local development

### Prerequisites

- Node.js and npm
- A Neon PostgreSQL database connection string once database work begins

### Setup

```bash
git clone https://github.com/karenmahr/mealplanner.git
cd mealplanner
npm install
```

Create a `.env.local` file when database work begins:

```env
DATABASE_URL="your-neon-postgresql-connection-string"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your-clerk-publishable-key"
CLERK_SECRET_KEY="your-clerk-secret-key"
```

Never commit `.env.local` or database credentials.

### Seed the database

```bash
npm run db:seed
```

This creates the tables from `lib/schema.sql` if they don't exist, then runs every file in `db/seeds` in order. It is safe to run more than once.

### Weekly meal planner migration

After seeding the database, run the weekly meal planner migration:

```bash
npm run db:migrate:weekly
```
This creates the schedule_weeks and meal_plan_entries tables required by the weekly planner.

Make sure your DATABASE_URL in .env.local points to your Neon PostgreSQL database before running the migration.

Run this command once when setting up a new database, before accessing /planner.

### Recipe API

`GET /api/recipes` returns the catalog as JSON: `{ "recipes": [...], "count": 6 }`.

- `search`: matches recipe titles, for example `/api/recipes?search=rice`
- `ingredients`: comma separated, and a recipe must contain all of them, for example `/api/recipes?ingredients=chicken,rice`
- Invalid input returns 400, a search with no matches returns 200 with an empty list, and server errors return 500 with a safe message.

### Run the application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Planned MVP

- Authentication and protected user workspace
- Recipe catalog and ingredient-based filtering
- Recipe detail pages
- Custom recipe create, read, update, and delete workflows
- Weekly lunch and dinner planner
- Responsive and accessible interface

Recipe feedback and ratings will be added after the core MVP is stable.

## Project conventions

- Application code lives in the root-level `app/`, `components/`, `lib/`, and `types/` directories.
- Database access runs only on the server.
- Database queries use parameterized SQL through the Neon serverless driver.
- SQL schema changes are stored as versioned migration files.
- Secrets are stored in local or Vercel environment variables, never in Git.
- Pull requests require teammate review before merging.

## Project planning

The Week 03 project specification and technical decisions are documented in [spec.md](./spec.md).

## Deployment

The application will be deployed to Vercel. The Neon `DATABASE_URL` will be configured in Vercel project environment variables before deployment.

## Current status

The project is in its planning and architecture phase for Week 03. Implementation begins in Week 04.

## Known issues

- Clerk authentication has not yet been configured.
- Database schema, migrations, and seed data have not yet been implemented.

## Future improvements

- Recipe ratings and feedback persistence
- Saved/favorite recipes
- Advanced recipe filtering
- Meal recommendations and meal swapping

### Database Migrations

If you are updating an existing Neon database instead of creating a fresh one from the base schema, copy and run the SQL inside `db/migrations/rename_password_to_password_hash.sql` in the Neon SQL Editor before starting the application.