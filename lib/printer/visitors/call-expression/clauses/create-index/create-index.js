import {createTypeChecker} from '@putout/type-checker';

const isConcurrently = createTypeChecker([
    ['-: node -> !CallExpression'],
    ['+: node.callee.name', '=', 'concurrently'],
]);

const isIfNotExists = createTypeChecker([
    ['-: node -> !CallExpression'],
    ['+: node.callee.name', '=', 'ifNotExists'],
]);

const isWhere = createTypeChecker([
    ['-: node -> !CallExpression'],
    ['+: node.callee.name', '=', 'where'],
]);

const isAccessMethod = createTypeChecker([
    ['-: node -> !CallExpression'],
    ['+: node.callee.name', '=', 'accessMethod'],
]);

const isOption = createTypeChecker([
    ['+: node.callee.name', '=', 'concurrently'],
    ['+: node.callee.name', '=', 'ifNotExists'],
    ['+: node.callee.name', '=', 'where'],
    ['+: node.callee.name', '=', 'accessMethod'],
]);

const isCol = (arg) => !isOption(arg);

export const printIndexBody = (path, {write, traverse}) => {
    const [name, table, ...rest] = path.get('arguments');
    const cols = rest.filter(isCol);
    const hasIfNotExists = rest.some(isIfNotExists);
    const hasConcurrently = rest.some(isConcurrently);
    const whereArg = rest.find(isWhere);
    const accessMethod = rest.find(isAccessMethod);
    
    if (hasIfNotExists)
        write('IF NOT EXISTS ');
    
    if (hasConcurrently)
        write('CONCURRENTLY ');
    
    traverse(name);
    write(' ON ');
    traverse(table);
    
    if (accessMethod) {
        write(' USING ');
        traverse(accessMethod.get('arguments.0'));
    }
    
    write(' (');
    
    for (const [i, col] of cols.entries()) {
        if (i > 0)
            write(', ');
        
        traverse(col);
    }
    
    write(')');
    
    if (whereArg) {
        write.newline();
        traverse(whereArg);
    }
};

export const createIndex = (path, printer) => {
    printer.write('CREATE INDEX ');
    printIndexBody(path, printer);
};
