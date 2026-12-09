SELECT u.name, p.title, COUNT(p.id) OVER (PARTITION BY u.id) AS author_posts FROM posts p JOIN users u ON u.id = p.user_id
