export const dropPolicy = (path, {write, traverse}) => {
    const [name, table] = path.get('arguments');
    
    write('DROP POLICY ');
    traverse(name);
    write(' ON ');
    traverse(table);
};
