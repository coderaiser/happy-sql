import {types} from '@putout/babel';
import {createTypeChecker} from '@putout/type-checker';
import {isJsonTuple, printJsonTuple} from './call-expression/clauses/json-op.js';

const {isCallExpression} = types;

const isSection = createTypeChecker([
    ['-: node -> !CallExpression'],
    ['+: node.callee.name', '=', 'section'],
]);

const KEEP_NEXT = [
    'begin',
    'savepoint',
    'rollbackTo',
    'releaseSavepoint',
];

const KEEP_PREVIOUS = [
    'commit',
    'rollback',
    'rollbackTo',
    'releaseSavepoint',
];

const isCall = ({node}, names) => isCallExpression(node) && names.includes(node.callee.name);

export const ArrayExpression = (path, printer) => {
    const {write, traverse} = printer;
    
    if (isJsonTuple(path.node))
        return printJsonTuple(path, printer);
    
    const elements = path.get('elements');
    const n = elements.length - 1;
    const isStatements = n && path.parentPath.isExpressionStatement();
    
    for (const [i, el] of elements.entries()) {
        traverse(el);
        
        if (isStatements && !isSection(el))
            write(';');
        
        if (i < n) {
            write.newline();
            
            if (!isCall(el, KEEP_NEXT) && !isCall(elements[i + 1], KEEP_PREVIOUS))
                write.newline();
        }
    }
};
