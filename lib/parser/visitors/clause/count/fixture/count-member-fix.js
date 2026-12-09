[
    select(
        count(
            p.id,
        ),
        from(
            posts as 'p',
        ),
    ),
];
