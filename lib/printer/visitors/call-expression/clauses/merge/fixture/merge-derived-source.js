[
    merge(
        t,
        values(
            1,
        ),
        on(
            t.id === 1,
        ),
        whenMatched(
            doNothing(),
        ),
    ),
];
