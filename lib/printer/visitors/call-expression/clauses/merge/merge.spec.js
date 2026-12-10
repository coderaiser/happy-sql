import {tryCatch} from 'try-catch';
import {convertJsToSql} from '#happy-sql';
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

test('happy-sql: printer: clause: merge-values-rows', (t) => {
    t.transform('merge-values-rows');
    t.end();
});

test('happy-sql: printer: clause: merge-insert-no-columns', (t) => {
    t.transform('merge-insert-no-columns');
    t.end();
});

test('happy-sql: printer: clause: merge-insert-one-column', (t) => {
    t.transform('merge-insert-one-column');
    t.end();
});

test('happy-sql: printer: clause: merge-when-condition', (t) => {
    t.transform('merge-when-condition');
    t.end();
});

test('happy-sql: printer: clause: merge-returning', (t) => {
    t.transform('merge-returning');
    t.end();
});

test('happy-sql: printer: clause: merge-alias-table', (t) => {
    t.transform('merge-alias-table');
    t.end();
});

test('happy-sql: printer: clause: merge-derived-source', (t) => {
    t.transform('merge-derived-source');
    t.end();
});

test('happy-sql: printer: clause: merge: unknown action', (t) => {
    const [error] = tryCatch(convertJsToSql, 'merge(t, s, on(t.id === s.id), whenMatched(foo()))');
    
    t.equal(error.message, 'merge action "foo" not supported yet');
    t.end();
});
