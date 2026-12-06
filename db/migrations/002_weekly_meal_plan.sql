CREATE TABLE IF NOT EXISTS schedule_weeks (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  week_start_date DATE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT schedule_weeks_user_week_unique
    UNIQUE (user_id, week_start_date),

  CONSTRAINT schedule_weeks_monday_check
    CHECK (EXTRACT(ISODOW FROM week_start_date) = 1)
);

CREATE TABLE IF NOT EXISTS meal_plan_entries (
  id SERIAL PRIMARY KEY,
  schedule_week_id INTEGER NOT NULL
    REFERENCES schedule_weeks(id) ON DELETE CASCADE,
  recipe_id INTEGER NOT NULL
    REFERENCES recipe(id) ON DELETE CASCADE,
  day_of_week SMALLINT NOT NULL
    CHECK (day_of_week BETWEEN 1 AND 7),
  meal_type VARCHAR(10) NOT NULL
    CHECK (meal_type IN ('lunch', 'dinner')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT meal_plan_entries_slot_unique
    UNIQUE (schedule_week_id, day_of_week, meal_type)
);
