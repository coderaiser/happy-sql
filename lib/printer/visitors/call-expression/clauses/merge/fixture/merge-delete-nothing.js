[
    merge(
        t,
        s,
        on(
            t.id === s.id,
        ),
        whenMatched(
            deleteRow(),
        ),
        whenNotMatched(
            doNothing(),
        ),
    ),
];
