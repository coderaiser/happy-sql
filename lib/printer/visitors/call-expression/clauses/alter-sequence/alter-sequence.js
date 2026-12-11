export const alterSequence = (path, {write, traverse}) => {
    const [name, ...actions] = path.get('arguments');
    
    write('ALTER SEQUENCE ');
    traverse(name);
    
    for (const action of actions) {
        write(' ');
        traverse(action);
    }
};
