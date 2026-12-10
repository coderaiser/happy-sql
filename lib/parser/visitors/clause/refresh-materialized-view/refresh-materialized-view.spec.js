import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: refresh-materialized-view', (t) => {
    t.transform('refresh-materialized-view');
    t.end();
});

test('happy-sql: parser: clause: refresh-materialized-view-concurrently', (t) => {
    t.transform('refresh-materialized-view-concurrently');
    t.end();
});
