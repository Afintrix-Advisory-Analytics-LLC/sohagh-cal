-- New people and teams start in Eastern time. Existing choices stay as they are.
ALTER TABLE "users" ALTER COLUMN "timeZone" SET DEFAULT 'America/New_York';
ALTER TABLE "Team" ALTER COLUMN "timeZone" SET DEFAULT 'America/New_York';
