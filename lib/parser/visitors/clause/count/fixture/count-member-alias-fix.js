[
    select(
        count(
            p.id,
        ) as 'n',
        from(
            posts as 'p',
        ),
    ),
];
