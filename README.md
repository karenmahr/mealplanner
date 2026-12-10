# MealPlanner

MealPlanner is a full-stack recipe catalog and weekly meal-planning application for busy families and students who want to decide what to cook from what they already have. Users can browse recipes, search by the ingredients in their pantry, sign in to add and edit their own recipes, and plan a lunch and dinner for each day of the week.

Live site: https://mealplanner-indol-two.vercel.app

## Team members

- Erandy Ramirez
- Nestor Rivera
- Andrew Parry
- Karen Mahr

## Technology stack

- Next.js with App Router
- TypeScript
- Tailwind CSS
- Neon PostgreSQL
- Neon serverless driver with parameterized SQL queries
- Versioned SQL migrations (no ORM)
- Auth.js v5 (NextAuth) with email and password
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
BETTER_AUTH_SECRET="a-long-random-string"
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

`GET /api/recipes` returns the catalog as JSON: `{ "recipes": [...], "count": 20 }`. The ingredient search on the recipes page calls this route from a client component.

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

The app is deployed on Vercel at https://mealplanner-indol-two.vercel.app. Every push to `main` deploys to production, and every pull request gets a preview deployment. `DATABASE_URL` and `BETTER_AUTH_SECRET` are set in the Vercel project environment variables.

## Current status

Working now:

- Sign in and sign out with Auth.js; creating and editing recipes requires sign-in
- Recipe catalog and recipe details loaded from Neon
- Ingredient search through `GET /api/recipes`
- Weekly lunch and dinner planner view

## Known issues

- There is no sign-up page yet; accounts are added directly in the database.
- The recipe create and edit forms do not save to the database yet.
- The weekly planner still uses a demo recipe and does not save plans (in progress in PR #22).
- Recipe feedback is only kept in the browser (in progress in PR #21).
- Seeded recipes do not have images, so cards show a placeholder.

## Future improvements

- Recipe ratings and feedback persistence
- Saved/favorite recipes
- Advanced recipe filtering
- Meal recommendations and meal swapping

### Database Migrations

If you are updating an existing Neon database instead of creating a fresh one from the base schema, copy and run the SQL inside `db/migrations/rename_password_to_password_hash.sql` in the Neon SQL Editor before starting the application.