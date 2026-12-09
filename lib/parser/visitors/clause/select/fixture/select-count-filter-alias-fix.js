[
    select(
        filter(
            count(
                '*',
            ),
            x > 1,
        ) as 'n',
        from(
            t,
        ),
    ),
];
