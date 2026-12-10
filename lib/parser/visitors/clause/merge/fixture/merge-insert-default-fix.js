[
    merge(
        t,
        s,
        on(
            t.id === s.id,
        ),
        whenNotMatched(
            mergeInsert(
                defaultValues(),
            ),
        ),
    ),
];
