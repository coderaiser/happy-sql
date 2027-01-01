const getValue = ({value}) => value;

export const begin = (path, {write}) => {
    const modes = path
        .node
        .arguments
        .map(getValue)
        .join(', ');
    
    write(modes ? `BEGIN ${modes}` : 'BEGIN');
};
