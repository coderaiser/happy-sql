import {types} from '@putout/babel';
import {isDerivedTable} from '../as-source/as-source.js';

const {isTSAsExpression} = types;

const printAliasable = (arg, {write, traverse}) => {
    if (isTSAsExpression(arg.node)) {
        traverse(arg.get('expression'));
        write(` AS ${arg.node.typeAnnotation.literal.value}`);
        
        return;
    }
    
    traverse(arg);
};

export const merge = (path, {write, traverse}) => {
    const [
        target,
        source,
        onArg,
        ...rest
    ] = path.get('arguments');
    
    write('MERGE INTO ');
    printAliasable(target, {
        write,
        traverse,
    });
    
    write.breakline();
    write('USING ');
    
    if (isDerivedTable(source.node)) {
        write('(');
        traverse(source);
        write(')');
    } else {
        traverse(source);
    }
    
    write.breakline();
    traverse(onArg);
    
    for (const arg of rest) {
        write.breakline();
        traverse(arg);
    }
};
