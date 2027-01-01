import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: alter-sequence: alter-sequence-set-logged', (t) => {
    t.transform('alter-sequence-set-logged');
    t.end();
});

test('happy-sql: printer: clause: alter-sequence: alter-sequence-set-unlogged', (t) => {
    t.transform('alter-sequence-set-unlogged');
    t.end();
});

test('happy-sql: printer: clause: alter-sequence: alter-sequence-owner', (t) => {
    t.transform('alter-sequence-owner');
    t.end();
});

test('happy-sql: printer: clause: alter-sequence: alter-sequence-rename', (t) => {
    t.transform('alter-sequence-rename');
    t.end();
});

test('happy-sql: printer: clause: alter-sequence: alter-sequence-set-schema', (t) => {
    t.transform('alter-sequence-set-schema');
    t.end();
});
