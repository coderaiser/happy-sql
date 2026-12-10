import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: merge', (t) => {
    t.transform('merge');
    t.end();
});

test('happy-sql: parser: clause: merge-delete-nothing', (t) => {
    t.transform('merge-delete-nothing');
    t.end();
});
