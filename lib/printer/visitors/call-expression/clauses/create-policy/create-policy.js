import {createTypeChecker} from '@putout/type-checker';

const isPolicyUsing = createTypeChecker([
    ['-: node -> !CallExpression'],
    ['+: node.callee.name', '=', 'policyUsing'],
]);

export const createPolicy = (path, {write, traverse}) => {
    const [name, table, ...rest] = path.get('arguments');
    const usingArg = rest.find(isPolicyUsing);
    
    write('CREATE POLICY ');
    traverse(name);
    write(' ON ');
    traverse(table);
    
    if (usingArg) {
        write(' ');
        traverse(usingArg);
    }
};

export const policyUsing = (path, {write, traverse}) => {
    write('USING (');
    traverse(path.get('arguments')[0]);
    write(')');
};
