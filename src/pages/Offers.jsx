import { useState } from 'react';
import { FiPlus } from 'react-icons/fi';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Tag from '../components/ui/Tag';
import { offers as mockOffers } from '../data/mockData';

const StatBox = ({ count, label }) => (
    <div className="text-center p-4 border-r border-gray-200 last:border-r-0">
        <p className="text-2xl font-bold text-gray-800">{count}</p>
        <p className="text-sm text-gray-500">{label}</p>
    </div>
);

const Offers = () => {
    const [activeTab, setActiveTab] = useState('All');
    const tabs = ['All Offers', 'Live', 'Scheduled', 'Draft', 'Published', 'Archived'];

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'live': return 'green';
            case 'scheduled': return 'amber';
            default: return 'gray';
        }
    };

    return (
        <>
            <PageHeader title="Offers Management">
                <Button>
                    <FiPlus className="inline -ml-1 mr-2" />
                    Create New Offer
                </Button>
            </PageHeader>

            <Card className="mb-8">
                <div className="grid grid-cols-2 md:grid-cols-4">
                    <StatBox count={4} label="Total Offers" />
                    <StatBox count={1} label="Currently active" />
                    <StatBox count={1} label="Scheduled" />
                    <StatBox count={1} label="Ready to promote" />
                </div>
            </Card>

            <Card>
                <div className="border-b border-gray-200 mb-4">
                    <nav className="-mb-px flex space-x-6 overflow-x-auto">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab.split(' ')[0])}
                                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab.split(' ')[0]
                                        ? 'border-primary text-primary'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Offer</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Redemptions</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {mockOffers.map((offer) => (
                                <tr key={offer.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{offer.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm"><Tag color={getStatusColor(offer.status)}>{offer.status}</Tag></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{offer.redemptions}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{offer.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                        <a href="#" className="text-secondary hover:text-secondary-dark">Edit</a>
                                        <a href="#" className="text-danger hover:text-danger/80">Archive</a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </>
    );
};

export default Offers;