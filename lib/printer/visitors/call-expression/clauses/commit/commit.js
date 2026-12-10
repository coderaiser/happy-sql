export const commit = (path, {write}) => {
    const [chain] = path.node.arguments;
    
    write(chain ? `COMMIT ${chain.value}` : 'COMMIT');
};
