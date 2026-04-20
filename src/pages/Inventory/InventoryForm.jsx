import { useState } from 'react';

// A placeholder for file upload
const ImageUploader = ({ label }) => (
    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
        <div className="space-y-1 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
            <div className="flex text-sm text-gray-600"><p className="pl-1">{label}</p></div>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
        </div>
    </div>
);


const InventoryForm = ({ item, onClose }) => {
    const [activeTab, setActiveTab] = useState('General');
    const tabs = ['General', 'Images', 'Pricing', 'Locations'];

    return (
        <div>
            <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex space-x-6">
                    {tabs.map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:border-gray-300'}`}
                        >{tab}</button>
                    ))}
                </nav>
            </div>

            {activeTab === 'General' && (
                <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-8">
                    <div>
                        <label htmlFor="product-name" className="block text-sm font-medium text-gray-700">Product Name</label>
                        <input type="text" id="product-name" defaultValue={item?.name || 'Banana Bread'} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring-primary" />
                    </div>
                    <div>
                        <label htmlFor="sku" className="block text-sm font-medium text-gray-700">SKU</label>
                        <input type="text" id="sku" defaultValue={item?.sku || 'BB-001'} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring-primary" />
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                        <select id="category" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring-primary">
                            <option>Bakery</option>
                            <option>Pastries</option>
                            <option>Drinks</option>
                        </select>
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea id="description" rows={4} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-primary focus:ring-primary" defaultValue="A delicious classic, our banana bread is moist and flavorful, perfect for breakfast or a snack."></textarea>
                    </div>
                </div>
            )}

            {activeTab === 'Images' && (
                <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Product Images</h3>
                    <p className="text-sm text-gray-500 mb-4">Add up to 4 images. The first image will be the main product image.</p>
                    <div className="grid grid-cols-2 gap-4">
                        <ImageUploader label="Upload Image 1" />
                        <ImageUploader label="Upload Image 2" />
                        <ImageUploader label="Upload Image 3" />
                        <ImageUploader label="Upload Image 4" />
                    </div>
                </div>
            )}

            {activeTab === 'Pricing' && <div className="p-4 text-center text-gray-500">Pricing options will go here.</div>}
            {activeTab === 'Locations' && <div className="p-4 text-center text-gray-500">Location availability settings will go here.</div>}

        </div>
    );
};

export default InventoryForm;