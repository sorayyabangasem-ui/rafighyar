-- Keep leaderboard fields readable, but never expose friend invitation codes
-- or allow direct client writes/deletes/truncation on the players table.
REVOKE ALL PRIVILEGES ON TABLE public.players FROM anon, authenticated;
GRANT SELECT (user_id, username, score, avatar)
ON TABLE public.players TO anon, authenticated;
