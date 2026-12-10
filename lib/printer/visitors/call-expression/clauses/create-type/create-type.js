export const createType = (path, {write, traverse}) => {
    const [name, definition] = path.get('arguments');
    
    write('CREATE TYPE ');
    traverse(name);
    write(' AS ');
    traverse(definition);
};

export const dropType = (path, {write, traverse}) => {
    write('DROP TYPE ');
    
    for (const [i, name] of path.get('arguments').entries()) {
        if (i > 0)
            write(', ');
        
        traverse(name);
    }
};

export const alterType = (path, {write, traverse}) => {
    const [name, ...actions] = path.get('arguments');
    
    write('ALTER TYPE ');
    traverse(name);
    
    for (const [i, action] of actions.entries()) {
        if (i > 0)
            write(', ');
        else
            write(' ');
        
        traverse(action);
    }
};

export const addValue = (path, {write, traverse}) => {
    write('ADD VALUE ');
    traverse(path.get('arguments')[0]);
};

export const enumType = (path, {write, traverse}) => {
    const args = path.get('arguments');
    
    write('ENUM (');
    
    for (const [i, arg] of args.entries()) {
        if (i > 0)
            write(', ');
        
        traverse(arg);
    }
    
    write(')');
};
