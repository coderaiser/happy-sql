import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

for (const name of [
    'alter-function-rename',
    'alter-function-owner',
    'alter-function-set-schema',
    'alter-procedure-rename',
    'alter-procedure-owner',
    'alter-procedure-set-schema',
])
    test(`happy-sql: parser: clause: alter-function: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });

test('happy-sql: parser: clause: alter-function: not supported action', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'ALTER FUNCTION f() DEPENDS ON EXTENSION foo');
    
    t.equal(error.message, 'alter_action_depends_on_extension not supported yet');
    t.end();
});
