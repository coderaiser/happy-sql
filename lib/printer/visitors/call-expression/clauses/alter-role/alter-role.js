export const alterRole = (path, {write, traverse}) => {
    const [name, ...options] = path.get('arguments');
    
    write('ALTER ROLE ');
    traverse(name);
    write(' WITH');
    
    for (const option of options) {
        write(' ');
        write(option.node.value);
    }
};
