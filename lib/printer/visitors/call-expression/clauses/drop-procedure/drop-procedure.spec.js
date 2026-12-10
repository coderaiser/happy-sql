import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: drop-procedure', (t) => {
    t.transform('drop-procedure');
    t.end();
});

test('happy-sql: printer: clause: drop-procedure-many', (t) => {
    t.transform('drop-procedure-many');
    t.end();
});
