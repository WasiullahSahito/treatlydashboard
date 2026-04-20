import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import Card from '../components/ui/Card';
import Tabs from '../components/ui/Tabs';
import { customerDetails } from '../data/mockData';

const CustomerInfo = ({ label, value }) => (
    <div>
        <dt className="text-sm font-medium text-gray-500">{label}</dt>
        <dd className="mt-1 text-sm text-gray-900">{value}</dd>
    </div>
);

const PurchaseHistoryTable = ({ history }) => (
    <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 mt-4">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Items</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {history.map(order => (
                    <tr key={order.id}>
                        <td className="px-6 py-4 text-sm font-medium text-secondary">{order.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{order.date}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{order.location}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{order.items.map(i => i.name).join(', ')}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{order.total}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const CustomerDetail = () => {
    let { customerId } = useParams();
    const customer = customerDetails;

    const [activeTab, setActiveTab] = useState('Orders');
    const tabs = [{ name: 'Overview' }, { name: 'Orders' }];

    return (
        <>
            <div className="mb-6">
                <Link to="/customers" className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900">
                    <FiArrowLeft className="mr-2" />
                    Back to Customers
                </Link>
            </div>

            <div className="flex items-center space-x-4 mb-8">
                <div className="w-16 h-16 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center text-white font-bold text-2xl">
                    EM
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">{customer.name}</h1>
                    <p className="text-sm text-gray-500">{customer.email} &bull; Joined {customer.joined}</p>
                </div>
            </div>

            <Card className="mb-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Customer Snapshot</h3>
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-8">
                    <CustomerInfo label="Total Orders" value={customer.totalOrders} />
                    <CustomerInfo label="Total Spend" value={customer.totalSpend} />
                    <CustomerInfo label="Avg. Order Value" value={customer.avgSpend} />
                    <CustomerInfo label="Last Seen" value={customer.lastSeen} />
                </dl>
            </Card>

            <Card>
                <Tabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
                <div className="py-4">
                    {activeTab === 'Orders' && <PurchaseHistoryTable history={customer.purchaseHistory} />}
                    {activeTab === 'Overview' && <div className="p-4 text-gray-500">Customer overview content goes here.</div>}
                </div>
            </Card>
        </>
    );
};

export default CustomerDetail;