import {createTypeChecker} from '@putout/type-checker';

const isIfExists = createTypeChecker([
    ['-: node -> !CallExpression'],
    ['+: node.callee.name', '=', 'ifExists'],
]);

export const alterView = (path, {write, traverse}) => {
    const args = path.get('arguments');
    
    write('ALTER VIEW ');
    
    if (isIfExists(args[0]))
        write('IF EXISTS ');
    
    const [name, ...actions] = isIfExists(args[0]) ? args.slice(1) : args;
    
    traverse(name);
    
    for (const action of actions) {
        write(' ');
        traverse(action);
    }
};
