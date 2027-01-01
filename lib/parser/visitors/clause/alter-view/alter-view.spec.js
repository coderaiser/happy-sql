import {tryCatch} from 'try-catch';
import {convertSqlToJs} from '#happy-sql';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: alter-view: alter-view-rename', (t) => {
    t.transform('alter-view-rename');
    t.end();
});

test('happy-sql: parser: clause: alter-view: alter-view-owner', (t) => {
    t.transform('alter-view-owner');
    t.end();
});

test('happy-sql: parser: clause: alter-view: alter-view-set-schema', (t) => {
    t.transform('alter-view-set-schema');
    t.end();
});

test('happy-sql: parser: clause: alter-view: alter-view-rename-column', (t) => {
    t.transform('alter-view-rename-column');
    t.end();
});

test('happy-sql: parser: clause: alter-view: alter-view-if-exists', (t) => {
    t.transform('alter-view-if-exists');
    t.end();
});

test('happy-sql: parser: clause: alter-view: not supported action', (t) => {
    const [error] = tryCatch(convertSqlToJs, 'ALTER VIEW v ALTER COLUMN a SET DEFAULT 1');
    
    t.equal(error.message, 'alter_action_alter_column not supported yet');
    t.end();
});
