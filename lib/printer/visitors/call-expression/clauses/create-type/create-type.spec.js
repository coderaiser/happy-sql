import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: create-type-enum', (t) => {
    t.transform('create-type-enum');
    t.end();
});

test('happy-sql: printer: clause: drop-type', (t) => {
    t.transform('drop-type');
    t.end();
});

test('happy-sql: printer: clause: alter-type-add-value', (t) => {
    t.transform('alter-type-add-value');
    t.end();
});

test('happy-sql: printer: clause: drop-type-many', (t) => {
    t.transform('drop-type-many');
    t.end();
});

test('happy-sql: printer: clause: alter-type-many', (t) => {
    t.transform('alter-type-many');
    t.end();
});
