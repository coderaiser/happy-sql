import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

for (const name of [
    'create-role',
    'create-role-login',
    'drop-role',
    'alter-role',
    'set-role',
])
    test(`happy-sql: parser: clause: role: ${name}`, (t) => {
        t.transform(name);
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
