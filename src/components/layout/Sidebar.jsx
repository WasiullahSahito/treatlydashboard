import { NavLink } from 'react-router-dom';
import { RxDashboard, RxCube, RxPerson, RxGear } from 'react-icons/rx';
import { FiTag, FiMessageSquare, FiSend } from 'react-icons/fi';

const navItems = [
    { to: '/', text: 'Dashboard', icon: <RxDashboard /> },
    { to: '/inventory', text: 'Inventory', icon: <RxCube /> },
    { to: '/offers', text: 'Offers', icon: <FiTag /> },
    { to: '/customers', text: 'Customers', icon: <RxPerson /> },
    { to: '/campaigns', text: 'Campaigns', icon: <FiSend /> },
    { to: '/whatsapp', text: 'WhatsApp Setup', icon: <FiMessageSquare /> },
    { to: '/settings', text: 'Settings', icon: <RxGear /> },
];

const Sidebar = () => {
    return (
        <div className="w-64 h-screen bg-white border-r border-gray-200 p-4 flex flex-col fixed top-0 left-0">
            <div className="p-2 mb-6">
                <span className="text-2xl font-bold text-primary">Treatly</span>
                <p className="text-xs text-gray-500">Merchant Back Office</p>
            </div>
            <nav className="flex flex-col space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end
                        className={({ isActive }) =>
                            `flex items-center space-x-3 p-2.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors duration-200 ${isActive ? 'bg-primary/10 text-primary font-semibold' : ''
                            }`
                        }
                    >
                        <span className="text-xl">{item.icon}</span>
                        <span>{item.text}</span>
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};

export default Sidebar;