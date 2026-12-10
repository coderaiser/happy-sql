import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

for (const name of [
    'alter-view-rename',
    'alter-view-owner',
    'alter-view-set-schema',
    'alter-view-rename-column',
    'alter-view-if-exists',
])
    test(`happy-sql: parser: clause: alter-view: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });

test('happy-sql: parser: clause: alter-view: not supported action', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'ALTER VIEW v ALTER COLUMN a SET DEFAULT 1');
    
    t.equal(error.message, 'alter_action_alter_column not supported yet');
    t.end();
});
