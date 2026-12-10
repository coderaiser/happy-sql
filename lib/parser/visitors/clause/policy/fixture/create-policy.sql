CREATE POLICY p ON t USING (user_id = current_user);
