import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: comment-table', (t) => {
    t.transform('comment-table');
    t.end();
});

test('happy-sql: printer: clause: comment-column', (t) => {
    t.transform('comment-column');
    t.end();
});

test('happy-sql: printer: clause: comment-trigger', (t) => {
    t.transform('comment-trigger');
    t.end();
});
