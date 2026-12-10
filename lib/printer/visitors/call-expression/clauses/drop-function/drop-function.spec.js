import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: drop-function', (t) => {
    t.transform('drop-function');
    t.end();
});

test('happy-sql: printer: clause: drop-function-many', (t) => {
    t.transform('drop-function-many');
    t.end();
});
