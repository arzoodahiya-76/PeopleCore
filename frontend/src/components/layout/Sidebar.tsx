import { NavLink } from 'react-router-dom';

import {
    LayoutDashboard,
    Users,
    Building2,
    Network,
    CalendarDays,
    CalendarCheck,
    Wallet,
    TrendingUp,
    BarChart3,
    ShieldCheck,
    Settings,
    Layers3
} from 'lucide-react';

const groups = [
    {
        title: 'WORKSPACE',
        items: [
            { name: 'Overview', path: '/', icon: LayoutDashboard },
            { name: 'Employees', path: '/employees', icon: Users },
            { name: 'Departments', path: '/departments', icon: Building2 },
            { name: 'Organisation Chart', path: '/organisation', icon: Network },
        ],
    },
    {
        title: 'WORKFORCE',
        items: [
            { name: 'Attendance', path: '/attendance', icon: CalendarDays },
            { name: 'Leave Management', path: '/leaves', icon: CalendarCheck },
            { name: 'Payroll', path: '/payroll', icon: Wallet },
            { name: 'Performance', path: '/performance', icon: TrendingUp },
        ],
    },
    {
        title: 'ADMINISTRATION',
        items: [
            { name: 'Reports', path: '/reports', icon: BarChart3 },
            { name: 'Audit Logs', path: '/audit', icon: ShieldCheck },
            { name: 'Settings', path: '/settings', icon: Settings },
        ],
    },
];

export default function Sidebar() {

    return (
        <aside className="sidebar">

            <div className="brand">
                <div className="brand-icon">
                    <Layers3 size={25} />
                </div>

                <div>
                    <h2>PeopleCore</h2>
                    <p>Workforce Management</p>
                </div>
            </div>

            <nav>

                {groups.map(group => (

                    <div className="nav-group" key={group.title}>

                        <p className="nav-label">
                            {group.title}
                        </p>

                        {group.items.map(item => (

                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/'}
                                className={({ isActive }) =>
                                    `nav-item ${isActive ? 'active' : ''}`
                                }
                            >
                                <item.icon size={19} />

                                <span>{item.name}</span>

                            </NavLink>

                        ))}

                    </div>

                ))}

            </nav>

            <div className="sidebar-footer">
                PeopleCore v1.0
                <p>Development Workspace</p>
            </div>

        </aside>
    );
}