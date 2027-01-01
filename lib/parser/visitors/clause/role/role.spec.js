import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: role: create-role', (t) => {
    t.transform('create-role');
    t.end();
});

test('happy-sql: parser: clause: role: create-role-login', (t) => {
    t.transform('create-role-login');
    t.end();
});

test('happy-sql: parser: clause: role: drop-role', (t) => {
    t.transform('drop-role');
    t.end();
});

test('happy-sql: parser: clause: role: alter-role', (t) => {
    t.transform('alter-role');
    t.end();
});

test('happy-sql: parser: clause: role: set-role', (t) => {
    t.transform('set-role');
    t.end();
});

test('happy-sql: parser: clause: create-role: not keyword option', (t) => {
    const [error] = tryCatch(convertSqlToJs, `CREATE ROLE r WITH LOGIN PASSWORD 'x'`);
    
    t.equal(error.message, 'role_option_password not supported yet');
    t.end();
});

test('happy-sql: parser: clause: alter-role: not options', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'ALTER ROLE r RENAME TO s');
    
    t.equal(error.message, 'alter_action_rename not supported yet');
    t.end();
});
