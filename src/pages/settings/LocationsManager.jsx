import { FiPlus } from 'react-icons/fi';
import Button from '../../components/ui/Button';
import Tag from '../../components/ui/Tag';
import { locations as mockLocations } from '../../data/mockData';

const LocationsManager = () => (
    <div className="mt-6">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Locations</h3>
            <Button variant="secondary"><FiPlus className="inline -ml-1 mr-2" /> Add Location</Button>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg">
            <ul className="divide-y divide-gray-200">
                {mockLocations.map(location => (
                    <li key={location.id} className="p-4 flex flex-wrap gap-4 items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-800">{location.name}</p>
                            <p className="text-sm text-gray-500">{location.address}</p>
                        </div>
                        <div className="flex items-center space-x-4 flex-shrink-0">
                            <Tag color={location.status === 'Enabled' ? 'green' : 'gray'}>{location.status}</Tag>
                            <button className="text-sm font-medium text-secondary hover:text-secondary-dark">Edit</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    </div>
);

export default LocationsManager;