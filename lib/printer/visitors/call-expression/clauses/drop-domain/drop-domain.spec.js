import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: drop-domain', (t) => {
    t.transform('drop-domain');
    t.end();
});

test('happy-sql: printer: clause: drop-domain-many', (t) => {
    t.transform('drop-domain-many');
    t.end();
});
