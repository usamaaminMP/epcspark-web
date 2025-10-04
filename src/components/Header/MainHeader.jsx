import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MainHeader.css';

const MainHeader = ({ sidebarCollapsed, onToggleSidebar }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // In a real app, you'd clear auth state and redirect to login
        navigate('/login');
    };

    return (
        <header className="admin-header">
            <div className="admin-header-left">
                <button
                    className="sidebar-toggle"
                    onClick={onToggleSidebar}
                    aria-label="Toggle sidebar"
                >
                    <i className="bi bi-list"></i>
                </button>
                <div className="admin-logo">
                    <img
                        src="/epc-spark-symbol-only.png"
                        alt="EPC Spark"
                        className="logo-image"
                    />
                    <span className="logo-text">EPCSPARK-ADMIN</span>
                </div>
            </div>

            <div className="admin-header-right">
                <button className="header-icon-btn" aria-label="Notifications">
                    <i className="bi bi-bell"></i>
                    <span className="notification-badge">3</span>
                </button>
                <div className="user-profile">
                    <button className="profile-btn" onClick={handleLogout}>
                        <i className="bi bi-person-circle"></i>
                        <span>Admin User</span>
                        <i className="bi bi-chevron-down"></i>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default MainHeader;
