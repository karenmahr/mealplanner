-- Add a creation timestamp to existing and future feedback entries.
ALTER TABLE feedback
ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
-- Ensure each user can submit only one review per recipe.
CREATE UNIQUE INDEX IF NOT EXISTS feedback_user_recipe_unique ON feedback (user_id, recipe_id);