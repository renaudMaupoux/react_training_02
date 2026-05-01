CREATE TABLE IF NOT EXISTS assignments (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  tags TEXT[] NOT NULL DEFAULT '{}'
);

INSERT INTO assignments (title, completed, tags)
SELECT *
FROM (
  VALUES
    ('Math Homework', FALSE, ARRAY['math', 'homework', 'urgent']::TEXT[]),
    ('Science Project', TRUE, ARRAY['science']::TEXT[]),
    ('History Essay', FALSE, ARRAY['history']::TEXT[]),
    ('Literature Review', TRUE, ARRAY['literature']::TEXT[]),
    ('Art Assignment', FALSE, ARRAY['art', 'creative', 'fun']::TEXT[])
) AS seed(title, completed, tags)
WHERE NOT EXISTS (SELECT 1 FROM assignments);
