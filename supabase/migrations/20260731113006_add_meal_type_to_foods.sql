/*
# Add meal_type column to foods table

1. Modified Tables
- `foods`: adds `meal_type` text column to categorize meals as breakfast, lunch, dinner, or snacks.
- Default value is 'snacks' so existing rows are not null.
- Adds a CHECK constraint to ensure only valid meal types are stored.

2. Security
- No RLS changes — existing policies remain intact.
*/

ALTER TABLE foods
  ADD COLUMN IF NOT EXISTS meal_type text NOT NULL DEFAULT 'snacks'
  CHECK (meal_type IN ('breakfast', 'lunch', 'dinner', 'snacks'));
