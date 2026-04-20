const Tag = ({ children, color = 'gray' }) => {
    const colors = {
        gray: 'bg-gray-100 text-gray-700',
        green: 'bg-success-light text-success',
        amber: 'bg-warning-light text-amber-800',
    };

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${colors[color]}`}>
            {children}
        </span>
    );
};

export default Tag;