[
    merge(
        users as 'u',
        as(
            values(
                'Иван',
                'new@mail.com',
            ),
            'v',
            name,
            email,
        ),
        on(
            u.email === v.email,
        ),
        whenMatched(
            set(
                name === v.name,
            ),
        ),
        whenNotMatched(
            mergeInsert([name, email], values(
                v.name,
                v.email,
            )),
        ),
    ),
];
