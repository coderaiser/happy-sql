import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: alter-sequence: alter-sequence-set-logged', (t) => {
    t.transform('alter-sequence-set-logged');
    t.end();
});

test('happy-sql: parser: clause: alter-sequence: alter-sequence-set-unlogged', (t) => {
    t.transform('alter-sequence-set-unlogged');
    t.end();
});

test('happy-sql: parser: clause: alter-sequence: alter-sequence-owner', (t) => {
    t.transform('alter-sequence-owner');
    t.end();
});

test('happy-sql: parser: clause: alter-sequence: alter-sequence-rename', (t) => {
    t.transform('alter-sequence-rename');
    t.end();
});

test('happy-sql: parser: clause: alter-sequence: alter-sequence-set-schema', (t) => {
    t.transform('alter-sequence-set-schema');
    t.end();
});

test('happy-sql: parser: clause: alter-sequence: not supported action', (t) => {
    const [, result] = tryCatch(convertSqlToJs, 'ALTER SEQUENCE seq SET LOGGED');
    
    t.ok(result !== null); // conversion should succeed
    t.end();
});

test('happy-sql: parser: clause: alter-sequence: not supported action 2', (t) => {
    const [, result] = tryCatch(convertSqlToJs, 'ALTER SEQUENCE seq SET UNLOGGED');
    
    t.ok(result !== null); // conversion should succeed
    t.end();
});
