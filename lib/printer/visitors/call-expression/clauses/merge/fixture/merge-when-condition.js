[
    merge(
        t,
        s,
        on(
            t.id === s.id,
        ),
        whenMatched(
            deleteRow(),
            s.x > 1,
        ),
    ),
];
