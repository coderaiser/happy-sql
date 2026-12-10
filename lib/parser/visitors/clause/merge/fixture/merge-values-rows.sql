MERGE INTO t
USING (VALUES (1, 'a'), (2, 'b')) AS s(id, name)
ON t.id = s.id
WHEN NOT MATCHED THEN INSERT (id, name) VALUES (s.id, s.name);
