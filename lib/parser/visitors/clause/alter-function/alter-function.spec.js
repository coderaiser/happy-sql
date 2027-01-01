import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: alter-function: alter-function-rename', (t) => {
    t.transform('alter-function-rename');
    t.end();
});

test('happy-sql: parser: clause: alter-function: alter-function-owner', (t) => {
    t.transform('alter-function-owner');
    t.end();
});

test('happy-sql: parser: clause: alter-function: alter-function-set-schema', (t) => {
    t.transform('alter-function-set-schema');
    t.end();
});

test('happy-sql: parser: clause: alter-function: alter-procedure-rename', (t) => {
    t.transform('alter-procedure-rename');
    t.end();
});

test('happy-sql: parser: clause: alter-function: alter-procedure-owner', (t) => {
    t.transform('alter-procedure-owner');
    t.end();
});

test('happy-sql: parser: clause: alter-function: alter-procedure-set-schema', (t) => {
    t.transform('alter-procedure-set-schema');
    t.end();
});

test('happy-sql: parser: clause: alter-function: not supported action', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'ALTER FUNCTION f() DEPENDS ON EXTENSION foo');
    
    t.equal(error.message, 'alter_action_depends_on_extension not supported yet');
    t.end();
});
