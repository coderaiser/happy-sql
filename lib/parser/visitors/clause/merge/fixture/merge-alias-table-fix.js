[
    merge(
        t,
        as(
            s,
            'x',
        ),
        on(
            t.id === x.id,
        ),
        whenMatched(
            doNothing(),
        ),
    ),
];
