import {convertCall} from '#parser/clause/call';
import {createTest} from '#parser/test';

const {test} = createTest(import.meta.url);

test('happy-sql: parser: clause: call', (t) => {
    t.transform('call');
    t.end();
});

test('happy-sql: parser: clause: call-no-args', (t) => {
    t.transform('call-no-args');
    t.end();
});

test('happy-sql: parser: clause: call: no args', (t) => {
    const result = convertCall({
        func: {
            name: {
                name: 'do_thing',
            },
        },
    });
    
    t.equal(result.arguments[0].arguments.length, 0);
    t.end();
});

test('happy-sql: parser: clause: call: no list', (t) => {
    const result = convertCall({
        func: {
            name: {
                name: 'do_thing',
            },
            args: {
                expr: {},
            },
        },
    });
    
    t.equal(result.arguments[0].arguments.length, 0);
    t.end();
});
