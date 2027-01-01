import {types} from '@putout/babel';

const isAssignmentExpressionNode = ({node}) => isAssignmentExpression(node);
const {isAssignmentExpression} = types;

export const withNamed = (path, {write, indent, traverse}) => {
    const args = path.get('arguments');
    const namedQueries = args.filter(isAssignmentExpressionNode);
    const finalStatement = args.at(-1);
    const last = namedQueries.length - 1;
    
    for (const [i, query] of namedQueries.entries()) {
        write(i ? '' : 'WITH ');
        write(query.get('left').node.name);
        write(' AS (');
        write.newline();
        indent.inc();
        write.indent();
        traverse(query.get('right'));
        indent.dec();
        write.newline();
        write(')');
        
        if (i < last)
            write(',');
        
        write.newline();
    }
    
    traverse(finalStatement);
};
