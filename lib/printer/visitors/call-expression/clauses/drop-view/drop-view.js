import {createTypeChecker} from '@putout/type-checker';

const isIfExists = createTypeChecker([
    ['-: node -> !CallExpression'],
    ['+: node.callee.name', '=', 'ifExists'],
]);

export const dropView = (path, {write, traverse}) => {
    const args = path.get('arguments');
    let rest = args;
    
    write('DROP VIEW ');
    
    if (args.length > 0 && isIfExists(args[0])) {
        write('IF EXISTS ');
        rest = args.slice(1);
    }
    
    for (const [i, arg] of rest.entries()) {
        if (i > 0)
            write(', ');
        
        traverse(arg);
    }
};
