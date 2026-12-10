import {types} from '@putout/babel';
import {convertCondition} from '#parser/clause/where';
import {findClause} from '#parser/clause/find';

const {identifier, callExpression} = types;

export const convertCreatePolicy = ({name, table, clauses}) => {
    const using = findClause(clauses, 'policy_using_clause');
    const args = [
        identifier(name.name),
        identifier(table.name),
    ];
    
    if (using)
        args.push(callExpression(identifier('policyUsing'), [
            convertCondition(using.expr),
        ]));
    
    return callExpression(identifier('createPolicy'), args);
};

export const convertDropPolicy = ({name, table}) => callExpression(identifier('dropPolicy'), [
    identifier(name.name),
    identifier(table.name),
]);
