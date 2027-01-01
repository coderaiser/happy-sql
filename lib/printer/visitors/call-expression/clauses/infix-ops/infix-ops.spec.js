import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

test('happy-sql: printer: clause: infix-ops: regex-match', (t) => {
    t.transform('regex-match');
    t.end();
});

test('happy-sql: printer: clause: infix-ops: regex-not-match', (t) => {
    t.transform('regex-not-match');
    t.end();
});

test('happy-sql: printer: clause: infix-ops: regex-imatch', (t) => {
    t.transform('regex-imatch');
    t.end();
});

test('happy-sql: printer: clause: infix-ops: regex-not-imatch', (t) => {
    t.transform('regex-not-imatch');
    t.end();
});

test('happy-sql: printer: clause: infix-ops: matches', (t) => {
    t.transform('matches');
    t.end();
});

test('happy-sql: printer: clause: infix-ops: overlaps', (t) => {
    t.transform('overlaps');
    t.end();
});

test('happy-sql: printer: clause: infix-ops: current-user-no-parens', (t) => {
    t.transform('current-user-no-parens');
    t.end();
});
