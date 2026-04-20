const PageHeader = ({ title, children }) => {
    return (
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
            <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
            <div className="flex items-center space-x-4">{children}</div>
        </div>
    );
};

export default PageHeader;