export const rollback = (path, {write}) => {
    const [chain] = path.node.arguments;
    
    write(chain ? `ROLLBACK ${chain.value}` : 'ROLLBACK');
};
