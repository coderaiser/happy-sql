import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

for (const name of ['execute', 'execute-noargs'])
    test(`happy-sql: printer: clause: execute-prepared: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });

test('happy-sql: printer: clause: execute-prepared-args', (t) => {
    t.transform('execute-prepared-args');
    t.end();
});
