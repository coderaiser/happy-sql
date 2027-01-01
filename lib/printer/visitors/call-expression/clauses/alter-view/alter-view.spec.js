import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: alter-view: alter-view-rename', (t) => {
    t.transform('alter-view-rename');
    t.end();
});

test('happy-sql: printer: clause: alter-view: alter-view-owner', (t) => {
    t.transform('alter-view-owner');
    t.end();
});

test('happy-sql: printer: clause: alter-view: alter-view-set-schema', (t) => {
    t.transform('alter-view-set-schema');
    t.end();
});

test('happy-sql: printer: clause: alter-view: alter-view-rename-column', (t) => {
    t.transform('alter-view-rename-column');
    t.end();
});

test('happy-sql: printer: clause: alter-view: alter-view-if-exists', (t) => {
    t.transform('alter-view-if-exists');
    t.end();
});
