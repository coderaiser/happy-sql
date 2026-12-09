import {types} from '@putout/babel';

const {isIdentifier} = types;

export const over = (path, {write, indent, traverse}) => {
    const args = path.get('arguments');
    const [func] = args;
    const clauses = args.slice(1);
    
    traverse(func);
    
    if (clauses.length && isIdentifier(clauses[0].node)) {
        write(' OVER ');
        traverse(clauses[0]);
        
        return;
    }
    
    write(' OVER (');
    
    if (clauses.length < 2) {
        for (const clause of clauses)
            traverse(clause);
        
        write(')');
        
        return;
    }
    
    write.newline();
    indent.inc();
    
    for (const [i, clause] of clauses.entries()) {
        if (i > 0)
            write.newline();
        
        write.indent();
        traverse(clause);
    }
    
    indent.dec();
    write.breakline();
    write(')');
};
