MERGE INTO users AS u
USING (VALUES ('Иван', 'new@mail.com')) AS v(name, email)
ON u.email = v.email
WHEN MATCHED THEN UPDATE SET name = v.name
WHEN NOT MATCHED THEN INSERT (name, email) VALUES (v.name, v.email)
