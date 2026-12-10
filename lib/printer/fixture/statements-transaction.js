[
    select(
        1,
    ),
    begin(),
    insert(
        into(
            posts, [user_id, title],
            values(
                1,
                'a',
            ),
        ),
    ),
    insert(
        into(
            posts, [user_id, title],
            values(
                2,
                'b',
            ),
        ),
    ),
    commit(),
    select(
        2,
    ),
];
