import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: create-policy', (t) => {
    t.transform('create-policy');
    t.end();
});

test('happy-sql: parser: clause: drop-policy', (t) => {
    t.transform('drop-policy');
    t.end();
});

test('happy-sql: parser: clause: create-policy-using', (t) => {
    t.transform('create-policy-using');
    t.end();
});
