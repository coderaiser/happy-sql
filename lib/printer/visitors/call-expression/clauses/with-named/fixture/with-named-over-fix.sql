WITH numbered AS (
    SELECT u.name, p.title, ROW_NUMBER() OVER (
        PARTITION BY u.id
        ORDER BY p.created_at DESC, P.id DESC
    ) AS rn
    FROM posts AS p
    JOIN users AS u ON u.id = p.user_id
)
SELECT name, title
FROM numbered
WHERE rn = 1
