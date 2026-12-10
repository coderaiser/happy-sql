import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: begin', (t) => {
    t.transform('begin');
    t.end();
});

test('happy-sql: printer: clause: begin-immediate', (t) => {
    t.transform('begin-immediate');
    t.end();
});

test('happy-sql: printer: clause: begin-modes', (t) => {
    t.transform('begin-modes');
    t.end();
});
