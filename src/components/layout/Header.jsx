const Header = ({ title }) => {
    return (
        <header className="bg-white shadow-sm sticky top-0 z-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">+61 455 123 456</span>
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-sm">
                            CM
                        </div>
                        <span className="text-sm font-medium text-gray-800">Cafe Milano</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;