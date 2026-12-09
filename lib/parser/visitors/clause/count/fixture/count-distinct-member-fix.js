[
    select(
        countDistinct(
            p.id,
        ),
        from(
            posts as 'p',
        ),
    ),
];
