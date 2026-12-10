import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: merge', (t) => {
    t.transform('merge');
    t.end();
});

test('happy-sql: printer: clause: merge-delete-nothing', (t) => {
    t.transform('merge-delete-nothing');
    t.end();
});
