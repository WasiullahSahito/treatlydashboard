import { HiArrowUp } from 'react-icons/hi';
import { FiPlus } from 'react-icons/fi';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const MetricCard = ({ title, value, change, changeText, isPositive = true }) => (
    <Card>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
        {change && (
            <div className="flex items-center text-sm mt-2">
                <HiArrowUp className={`${isPositive ? 'text-success' : 'text-danger transform rotate-180'} mr-1`} />
                <span className={`${isPositive ? 'text-success' : 'text-danger'} font-semibold`}>{change}</span>
                <span className="text-gray-500 ml-1">{changeText}</span>
            </div>
        )}
    </Card>
);

const LiveOfferCard = () => (
    <Card>
        <div className="flex justify-between items-start">
            <div>
                <h2 className="text-xl font-semibold text-gray-800">50% Off Espresso</h2>
                <p className="text-sm text-gray-500 mt-1">12 redemptions</p>
                <p className="text-sm text-gray-500">3h 45m remaining</p>
            </div>
            <span className="bg-success-light text-success text-xs font-semibold px-2.5 py-1 rounded-full">Live</span>
        </div>
        <div className="mt-6 flex space-x-3">
            <Button variant="secondary">Edit</Button>
            <Button variant="secondary">Pause</Button>
        </div>
    </Card>
);

const Dashboard = () => {
    return (
        <>
            <PageHeader title="Dashboard">
                <Button variant="secondary">Redeem Offer</Button>
                <Button>
                    <FiPlus className="inline -ml-1 mr-2" />
                    Create New Offer
                </Button>
            </PageHeader>

            <div className="mb-8">
                <LiveOfferCard />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MetricCard title="Today's Redemptions" value="24" change="+ 6" changeText="from yesterday" />
                <MetricCard title="Last Broadcast Opens" value="78" change="65%" changeText="of subscribers" />
                <MetricCard title="New WhatsApp Signups" value="8" change="+ 3" changeText="from yesterday" />
            </div>
        </>
    );
};

export default Dashboard;