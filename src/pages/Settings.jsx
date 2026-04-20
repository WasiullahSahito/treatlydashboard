import { useState } from 'react';
import PageHeader from '../components/ui/PageHeader';
import Tabs from '../components/ui/Tabs';
import Button from '../components/ui/Button';
import BusinessDetailsSettings from './settings/BusinessDetailsSettings';
import LocationsManager from './settings/LocationsManager';

const PlaceholderContent = ({ title }) => <div className="mt-6 text-gray-500">{title} settings will go here.</div>

const Settings = () => {
    const [activeTab, setActiveTab] = useState('Business Details');
    const tabs = [
        { name: 'Business Details' },
        { name: 'Branding' },
        { name: 'Locations Manager' }
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'Business Details':
                return <BusinessDetailsSettings />;
            case 'Locations Manager':
                return <LocationsManager />;
            case 'Branding':
                return <PlaceholderContent title="Branding" />;
            default:
                return null;
        }
    }

    return (
        <>
            <PageHeader title="Settings">
                <Button>Save Changes</Button>
            </PageHeader>
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <Tabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
                {renderContent()}
            </div>
        </>
    );
};

export default Settings;