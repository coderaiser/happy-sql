[
    withNamed(
        numbered = select(
            u.name,
            p.title,
            over(
                ROW_NUMBER(),
                partitionBy(
                    u.id,
                ),
                orderBy(
                    desc(
                        p.created_at,
                    ),
                    desc(
                        P.id,
                    ),
                ),
            ) as 'rn',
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
        select(
            name,
            title,
            from(
                numbered,
                where(
                    rn === 1,
                ),
            ),
        ),
    ),
];
