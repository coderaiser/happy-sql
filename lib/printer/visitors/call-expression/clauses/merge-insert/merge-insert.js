import {types} from '@putout/babel';

const {isArrayExpression} = types;

export const mergeInsert = (path, {write, traverse}) => {
    const args = path.get('arguments');
    
    write('INSERT ');
    
    if (args.length === 1) {
        traverse(args[0]);
        
        return;
    }
    
    const [columns, source] = args;
    
    write('(');
    
    if (isArrayExpression(columns.node)) {
        const colArgs = columns.get('elements');
        
        for (const [i, col] of colArgs.entries()) {
            if (i > 0)
                write(', ');
            
            traverse(col);
        }
    } else {
        traverse(columns);
    }
    
    write(') ');
    traverse(source);
};
