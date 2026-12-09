[
    select(
        over(
            sum(
                amount,
            ),
            partitionBy(
                kind,
            ),
        ) as 's',
        from(
            t,
        ),
    ),
];
