import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: create-type-enum', (t) => {
    t.transform('create-type-enum');
    t.end();
});

test('happy-sql: parser: clause: drop-type', (t) => {
    t.transform('drop-type');
    t.end();
});

test('happy-sql: parser: clause: alter-type-add-value', (t) => {
    t.transform('alter-type-add-value');
    t.end();
});

test('happy-sql: parser: clause: create-type: not enum', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'CREATE TYPE t AS (a int)');
    
    t.equal(error.message, 'composite_type_definition not supported yet');
    t.end();
});

test('happy-sql: parser: clause: alter-type: not add value', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'ALTER TYPE t RENAME TO u');
    
    t.equal(error.message, 'alter_action_rename not supported yet');
    t.end();
});
