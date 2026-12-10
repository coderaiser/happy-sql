import {types} from '@putout/babel';

const {isCallExpression} = types;

const isConcurrently = (arg) => isCallExpression(arg.node) && arg.node.callee.name === 'concurrently';

export const refreshMaterializedView = (path, {write, traverse}) => {
    const args = path.get('arguments');
    const [name] = args;
    
    const hasConcurrently = args
        .slice(1)
        .some(isConcurrently);
    
    write('REFRESH MATERIALIZED VIEW ');
    
    if (hasConcurrently)
        write('CONCURRENTLY ');
    
    traverse(name);
};
