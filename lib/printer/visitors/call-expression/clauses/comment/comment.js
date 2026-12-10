export const comment = (path, {write, traverse}) => {
    const [keyword, name, ...rest] = path.get('arguments');
    const message = rest.pop();
    const [tableName] = rest;
    
    write(`COMMENT ON ${keyword.node.value} `);
    traverse(name);
    
    if (tableName) {
        write(' ON ');
        traverse(tableName);
    }
    
    write(' IS ');
    traverse(message);
};
