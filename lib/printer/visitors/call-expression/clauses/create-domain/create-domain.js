export const createDomain = (path, {write, traverse}) => {
    const [name, dataType, ...constraints] = path.get('arguments');
    
    write('CREATE DOMAIN ');
    traverse(name);
    write(' AS ');
    traverse(dataType);
    
    for (const constraint of constraints) {
        write(' ');
        traverse(constraint);
    }
};
