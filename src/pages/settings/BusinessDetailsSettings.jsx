const BusinessDetailsSettings = () => (
    <div className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-6 sm:gap-x-6">
        <div className="sm:col-span-3">
            <label htmlFor="business-name" className="block text-sm font-medium text-gray-700">Business Name</label>
            <input type="text" id="business-name" defaultValue="Cafe Milano" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring-primary" />
        </div>
        <div className="sm:col-span-3">
            <label htmlFor="company-number" className="block text-sm font-medium text-gray-700">ACN (Australian Company Number)</label>
            <input type="text" id="company-number" defaultValue="123 456 789" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring-primary" />
        </div>
        <div className="sm:col-span-6">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Business Description</label>
            <textarea id="description" rows={3} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring-primary"></textarea>
        </div>
        <div className="sm:col-span-6">
            <label className="block text-sm font-medium text-gray-700">Business Logo</label>
            <div className="mt-1 flex items-center">
                <span className="inline-block h-12 w-12 rounded-md overflow-hidden bg-gray-100">
                    {/* Placeholder for actual logo */}
                    <svg className="h-full w-full text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 20.993V24H0v-2.997A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                </span>
                <button type="button" className="ml-5 bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                    Change
                </button>
            </div>
        </div>
    </div>
);

export default BusinessDetailsSettings;