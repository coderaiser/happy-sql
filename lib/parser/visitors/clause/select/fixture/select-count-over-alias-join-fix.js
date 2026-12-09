[
    select(
        u.name,
        p.title,
        over(
            count(
                p.id,
            ),
            partitionBy(
                u.id,
            ),
        ) as 'author_posts',
        from(
            posts as 'p',
            join(
                users as 'u',
                on(
                    u.id === p.user_id,
                ),
            ),
        ),
    ),
];
