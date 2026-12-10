[
    merge(
        t,
        s,
        on(
            t.id === s.id,
        ),
        whenNotMatched(
            mergeInsert(
                values(
                    1,
                ),
            ),
        ),
    ),
];
