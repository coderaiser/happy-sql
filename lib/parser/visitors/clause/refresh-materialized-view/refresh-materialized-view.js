import {types} from '@putout/babel';

const {identifier, callExpression} = types;

export const convertRefreshMaterializedView = (stmt) => {
    const args = [
        identifier(stmt.name.name),
    ];
    
    if (stmt.concurrentlyKw)
        args.push(callExpression(identifier('concurrently'), []));
    
    return callExpression(identifier('refreshMaterializedView'), args);
};
