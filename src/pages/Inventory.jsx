import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Tag from '../components/ui/Tag';
import Modal from '../components/ui/Modal';
import InventoryForm from './Inventory/InventoryForm';
import { inventory as mockInventory } from '../data/mockData';

const getStatusColor = (status) => {
    if (status === 'In Stock') return 'green';
    if (status === 'Low Stock') return 'amber';
    return 'gray';
};

const Inventory = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);

    const handleAddItem = () => {
        setSelectedItem(null);
        setIsModalOpen(true);
    };

    const handleEditItem = (item) => {
        setSelectedItem(item);
        setIsModalOpen(true);
    };

    return (
        <>
            <PageHeader title="Inventory">
                <Button onClick={handleAddItem}>
                    <FiPlus className="inline -ml-1 mr-2" />
                    Add Item
                </Button>
            </PageHeader>

            <Card>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            <th className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {mockInventory.map((item) => (
                            <tr key={item.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{item.name}</div>
                                    <div className="text-sm text-gray-500">{item.sku}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.category}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.stock}</td>
                                <td className="px-6 py-4 whitespace-nowrap"><Tag color={getStatusColor(item.status)}>{item.status}</Tag></td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => handleEditItem(item)} className="text-secondary hover:text-secondary-dark">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={selectedItem ? `Edit ${selectedItem.name}` : 'Add New Item'}
                footer={
                    <div className="space-x-3">
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button onClick={() => setIsModalOpen(false)}>Save</Button>
                    </div>
                }
            >
                <InventoryForm item={selectedItem} onClose={() => setIsModalOpen(false)} />
            </Modal>
        </>
    );
};

export default Inventory;