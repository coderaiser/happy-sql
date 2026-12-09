import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: count', (t) => {
    t.transform('count');
    t.end();
});

test('happy-sql: parser: clause: count-one', (t) => {
    t.transform('count-one');
    t.end();
});

test('happy-sql: parser: clause: count-distinct', (t) => {
    t.transform('count-distinct');
    t.end();
});

test('happy-sql: parser: clause: count-member', (t) => {
    t.transform('count-member');
    t.end();
});

test('happy-sql: parser: clause: count-member-alias', (t) => {
    t.transform('count-member-alias');
    t.end();
});

test('happy-sql: parser: clause: count-distinct-member', (t) => {
    t.transform('count-distinct-member');
    t.end();
});
