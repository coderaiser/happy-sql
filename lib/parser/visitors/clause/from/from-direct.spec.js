import test from 'supertape';
import {print} from '@putout/printer';
import {types} from '@putout/babel';
import {tryCatch} from 'try-catch';
import {convertFrom} from '#parser/clause/from';

const {
    file,
    program,
    expressionStatement,
} = types;

const toString = (ast) => print(file(program([
    expressionStatement(ast),
]))).trim();

test('happy-sql: parser: clause: from: unknown operator throws', (t) => {
    const [error] = tryCatch(convertFrom, {
        expr: {
            type: 'join_expr',
            left: {
                type: 'identifier',
                name: 'a',
            },
            right: {
                type: 'identifier',
                name: 'b',
            },
            specification: {
                type: 'join_on',
                expr: {
                    type: 'binary_expr',
                    operator: {
                        type: 'keyword',
                        text: 'X',
                    },
                    left: {
                        type: 'identifier',
                        name: 'x',
                    },
                    right: {
                        type: 'number_literal',
                        value: 1,
                    },
                },
            },
        },
    });
    
    t.equal(error.message, 'operator "undefined" not supported yet');
    t.end();
});
