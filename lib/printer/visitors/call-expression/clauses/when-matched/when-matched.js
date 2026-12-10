import {types} from '@putout/babel';

const {isCallExpression} = types;

const ACTION_WRITERS = {
    set: (action, {write, traverse}) => {
        write('UPDATE ');
        traverse(action);
    },
    doNothing: (action, {write}) => {
        write('DO NOTHING');
    },
    deleteRow: (action, {write}) => {
        write('DELETE');
    },
    mergeInsert: (action, {traverse}) => {
        traverse(action);
    },
};

const printAction = (action, printer) => {
    const {name} = action.node.callee;
    const writeAction = ACTION_WRITERS[name];
    
    if (!writeAction)
        throw Error(`merge action "${name}" not supported yet`);
    
    writeAction(action, printer);
};

const printWhen = (notMatched) => (path, printer) => {
    const {write} = printer;
    
    const [action, condition] = path.get('arguments');
    
    write('WHEN ');
    
    if (notMatched)
        write('NOT ');
    
    write('MATCHED ');
    
    if (condition) {
        write('AND ');
        printer.traverse(condition);
        write(' ');
    }
    
    write('THEN ');
    printAction(action, printer);
};

export const whenMatched = printWhen(false);
export const whenNotMatched = printWhen(true);

export const isMergeAction = (node) => isCallExpression(node) && Boolean(ACTION_WRITERS[node.callee.name]);
