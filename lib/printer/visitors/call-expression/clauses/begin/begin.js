export const begin = (path, {write}) => {
    const modes = path
        .node
        .arguments
        .map(({value}) => value)
        .join(', ');
    
    write(modes ? `BEGIN ${modes}` : 'BEGIN');
};
