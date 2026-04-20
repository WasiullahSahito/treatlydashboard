export const offers = [
    { id: 1, name: '50% Off Espresso', status: 'Live', redemptions: 122, date: 'May 7, 2025' },
    { id: 2, name: 'Coffee & Pastry Deal', status: 'Scheduled', redemptions: 0, date: 'May 8, 2025' },
    { id: 3, name: 'Free Donut with Any Coffee', status: 'Archived', redemptions: 873, date: 'Apr 28, 2025' },
    { id: 4, name: 'Buy 2 Get 1 Free Muffins', status: 'Archived', redemptions: 1045, date: 'Apr 15, 2025' },
];

export const customers = [
    { id: 1, name: 'Emily Martinez', email: 'emily.m@example.com', status: 'Active', orders: 24, lastActive: 'May 5, 2025' },
    { id: 2, name: 'John Sanders', email: 'john.s@example.com', status: 'Active', orders: 12, lastActive: 'May 3, 2025' },
    { id: 3, name: 'Jessica Chen', email: 'jess.c@example.com', status: 'Inactive', orders: 2, lastActive: 'Jan 12, 2025' },
];

export const inventory = [
    { id: 1, name: 'Banana Bread', sku: 'BB-001', category: 'Bakery', stock: 12, status: 'In Stock' },
    { id: 2, name: 'Croissant', sku: 'CR-001', category: 'Pastries', stock: 24, status: 'In Stock' },
    { id: 3, name: 'Espresso Beans', sku: 'EB-001', category: 'Coffee', stock: 5, status: 'Low Stock' },
    { id: 4, name: 'Orange Juice', sku: 'OJ-001', category: 'Drinks', stock: 0, status: 'Out of Stock' },
];

export const customerDetails = {
    id: 1,
    name: 'Emily Martinez',
    email: 'emily.m@example.com',
    phone: '(555) 123-4567',
    joined: 'May 12, 2024 (1 year, 0 months)',
    totalOrders: 24,
    totalSpend: '$520.00',
    avgSpend: '$21.67',
    avgVisits: '2.4 per week',
    lastSeen: 'May 5, 2025 (1 day ago)',
    purchaseHistory: [
        { id: '#ORD-42785', date: 'May 5, 2025', location: 'Sydney - Downtown', items: [{ name: 'Banana Bread (1)', price: '$5.00' }, { name: 'Regular Coffee (1)', price: '$3.80' }], total: '$8.80' },
        { id: '#ORD-42113', date: 'Apr 28, 2025', location: 'Sydney - Westfield', items: [{ name: 'Croissant (2)', price: '$7.00' }], total: '$7.00' },
        { id: '#ORD-41998', date: 'Apr 25, 2025', location: 'Sydney - Downtown', items: [{ name: 'Espresso (1)', price: '$3.50' }], total: '$3.50' },
    ],
};

export const locations = [
    { id: 1, name: 'Cafe Milano - Downtown', address: '123 Main Street, Sydney NSW 2000', phone: '+61 455 123 456', status: 'Enabled' },
    { id: 2, name: 'Cafe Milano - Westfield', address: '45 Pitt Street, Sydney NSW 2000', phone: '+61 455 789 012', status: 'Enabled' },
];