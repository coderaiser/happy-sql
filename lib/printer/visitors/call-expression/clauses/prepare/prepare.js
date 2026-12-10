const isArray = (path) => path.isArrayExpression();

export const prepare = (path, {write, traverse}) => {
    const [name, ...rest] = path.get('arguments');
    const stmt = rest.pop();
    
    write('PREPARE ');
    traverse(name);
    
    if (rest.length && isArray(rest[0])) {
        write('(');
        
        for (const [i, param] of rest[0].get('elements').entries()) {
            if (i > 0)
                write(', ');
            
            traverse(param);
        }
        
        write(')');
    }
    
    write(' AS ');
    traverse(stmt);
};
