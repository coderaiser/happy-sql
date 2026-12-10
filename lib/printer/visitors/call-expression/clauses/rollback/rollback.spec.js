import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: rollback', (t) => {
    t.transform('rollback');
    t.end();
});

test('happy-sql: printer: clause: rollback-and-no-chain', (t) => {
    t.transform('rollback-and-no-chain');
    t.end();
});
