SELECT 1;

BEGIN;
INSERT INTO posts (user_id, title) VALUES (1, 'a');

INSERT INTO posts (user_id, title) VALUES (2, 'b');
COMMIT;

SELECT 2;
