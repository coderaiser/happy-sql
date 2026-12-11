import {createTest} from '#printer/test';

const {test} = createTest(import.meta.url);

for (const name of [
    'alter-function-rename',
    'alter-function-owner',
    'alter-function-set-schema',
    'alter-procedure-rename',
    'alter-procedure-owner',
    'alter-procedure-set-schema',
    'alter-function-volatile',
    'alter-function-stable',
    'alter-function-immutable',
    'alter-function-leakproof',
    'alter-function-not-leakproof',
    'alter-function-called-on-null-input',
    'alter-function-returns-null-on-null-input',
    'alter-function-strict',
    'alter-function-parallel-safe',
    'alter-function-parallel-unsafe',
    'alter-function-parallel-restricted',
    'alter-function-security-definer',
    'alter-function-security-invoker',
    'alter-function-cost',
    'alter-function-rows',
    'alter-function-support',
    'alter-procedure-security-definer',
])
    test(`happy-sql: printer: clause: alter-function: ${name}`, (t) => {
        t.transform(name);
        t.end();
    });
