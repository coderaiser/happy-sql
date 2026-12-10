import {types} from '@putout/babel';

const {isCallExpression} = types;

const DERIVED_TABLE_NAMES = [
    'values',
    'subquery',
];

export const isDerivedTable = (node) => isCallExpression(node) && DERIVED_TABLE_NAMES.includes(node.callee.name);

const printSource = (source, {write, traverse}) => {
    if (!isDerivedTable(source.node))
        return traverse(source);
    
    write('(');
    traverse(source);
    write(')');
};

export const as = (path, {write, traverse}) => {
    const [source, alias, ...columns] = path.get('arguments');
    
    printSource(source, {
        write,
        traverse,
    });
    
    write(` AS ${alias.node.value}`);
    
    if (!columns.length)
        return;
    
    write('(');
    
    for (const [i, column] of columns.entries()) {
        if (i > 0)
            write(', ');
        
        traverse(column);
    }
    
    write(')');
};
