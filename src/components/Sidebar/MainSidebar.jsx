import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './MainSidebar.css';

const MainSidebar = ({ collapsed }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: 'bi-speedometer2', hasChevron: false, path: '/admin/dashboard' },
        { id: 'users', label: 'User Management', icon: 'bi-people', hasChevron: true, path: '/admin/users' },
        { id: 'subscriptions', label: 'Subscription Management', icon: 'bi-credit-card', hasChevron: true, path: '/admin/subscriptions' },
        { id: 'content', label: 'Content Management', icon: 'bi-file-text', hasChevron: true, path: '/admin/content' },
        { id: 'communication', label: 'Communication Management', icon: 'bi-chat-dots', hasChevron: true, path: '/admin/communication' },
        { id: 'monitoring', label: 'System Monitoring', icon: 'bi-graph-up', hasChevron: true, path: '/admin/monitoring' }
    ];

    const handleMenuClick = (item) => {
        if (item.path) {
            navigate(item.path);
        } else {
            // For items without defined paths, show alert for now
            alert(`${item.id} functionality coming soon!`);
        }
    };

    const isActive = (item) => {
        // If it's the dashboard item, check for exact match or if we're on the main admin route
        if (item.id === 'dashboard') {
            return location.pathname === '/admin' ||
                location.pathname === '/admin/' ||
                location.pathname === '/admin/dashboard';
        }
        // For other items, check for exact path match
        return location.pathname === item.path;
    };

    return (
        <aside className={`admin-sidebar ${collapsed ? 'collapsed' : ''}`}>
            <nav className="admin-nav">
                <ul className="nav-list">
                    {menuItems.map((item) => (
                        <li key={item.id} className="nav-item">
                            <button
                                className={`nav-link ${isActive(item) ? 'active' : ''}`}
                                onClick={() => handleMenuClick(item)}
                            >
                                <i className={`${item.icon} nav-icon`}></i>
                                <span className="nav-label">{item.label}</span>
                                {item.hasChevron && (
                                    <i className="bi bi-chevron-right nav-chevron"></i>
                                )}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

export default MainSidebar;
