export const createRole = (path, {write, traverse}) => {
    const [name, ...options] = path.get('arguments');
    
    write('CREATE ROLE ');
    traverse(name);
    
    for (const option of options) {
        write(' ');
        write(option.node.value);
    }
};
