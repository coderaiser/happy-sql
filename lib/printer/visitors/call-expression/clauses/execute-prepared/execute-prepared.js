export const executePrepared = (path, {write, traverse}) => {
    const [name, ...args] = path.get('arguments');
    
    write('EXECUTE ');
    traverse(name);
    
    if (!args.length)
        return;
    
    write('(');
    
    for (const [i, arg] of args.entries()) {
        if (i > 0)
            write(', ');
        
        traverse(arg);
    }
    
    write(')');
};
