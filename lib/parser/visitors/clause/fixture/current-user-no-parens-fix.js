[
    select(
        '*',
        from(
            t,
            where(
                user_id === current_user,
            ),
        ),
    ),
];
