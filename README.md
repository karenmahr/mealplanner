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

### Migrations for an existing database

After seeding a new database, run the weekly meal planner migration:

```bash
npm run db:migrate:weekly
```

This creates the `schedule_weeks` and `meal_plan_entries` tables required by the weekly planner.

For an existing Neon database, run each pending SQL file in `db/migrations/` once through the Neon SQL Editor. In particular, `003_recipe_image_urls.sql` fills only blank catalog image URLs and does not replace a user-provided image. Merging a pull request does **not** execute SQL migrations automatically.

Make sure `DATABASE_URL` in `.env.local` points to the intended Neon database before running a migration.

### Recipe API

`GET /api/recipes` returns the catalog as JSON: `{ "recipes": [...], "count": number }`. The ingredient search on the recipes page calls this route from a client component.

- `search`: matches recipe titles, for example `/api/recipes?search=rice`
- `ingredients`: comma separated, and a recipe must contain all of them, for example `/api/recipes?ingredients=chicken,rice`
- Invalid input returns 400, a search with no matches returns 200 with an empty list, and server errors return 500 with a safe message.

### Run the application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Project conventions

- `app/` contains routes and Next.js file conventions; reusable UI lives in `components/`.
- `components/auth`, `components/recipes`, `components/planner`, and `components/feedback` group UI by feature.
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

- Sign up, sign in, and sign out with Auth.js; creating, editing, deleting recipes and using the planner require sign-in
- Recipe catalog and recipe details loaded from Neon
- Ingredient search through `GET /api/recipes`, including keyboard-accessible tags
- Recipe create, edit, and delete workflows, including ingredients and quantities
- Recipe ratings and feedback persisted in Neon
- Weekly lunch and dinner planner with per-user persistence

## Known issues

- The production Neon owner must run pending SQL migration files manually; a deployment cannot do this automatically.
- Existing catalog images remain placeholders until `003_recipe_image_urls.sql` is run on production.

## Future improvements

- Saved/favorite recipes
- Advanced recipe filtering
- Meal recommendations and meal swapping

### Database Migrations

If you are updating an existing Neon database instead of creating a fresh one from the base schema, apply the pending SQL files in `db/migrations/` in their documented order through the Neon SQL Editor.
