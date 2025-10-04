import React, { useState } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import './UserManagement.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const UserManagement = () => {
    // Mock data - in a real app, this would come from an API
    const [users] = useState([
        {
            id: 1,
            name: 'John Doe',
            email: 'john.doe@example.com',
            role: 'Admin',
            status: 'Active',
            joinDate: '2024-01-15',
            lastLogin: '2024-01-20'
        },
        {
            id: 2,
            name: 'Jane Smith',
            email: 'jane.smith@example.com',
            role: 'User',
            status: 'Active',
            joinDate: '2024-01-10',
            lastLogin: '2024-01-19'
        },
        {
            id: 3,
            name: 'Mike Johnson',
            email: 'mike.johnson@example.com',
            role: 'User',
            status: 'Inactive',
            joinDate: '2024-01-05',
            lastLogin: '2024-01-15'
        },
        {
            id: 4,
            name: 'Sarah Wilson',
            email: 'sarah.wilson@example.com',
            role: 'Moderator',
            status: 'Active',
            joinDate: '2024-01-12',
            lastLogin: '2024-01-20'
        }
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterRole, setFilterRole] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');
    const [selectedTimeframe, setSelectedTimeframe] = useState('7D');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(8);

    // Filter users based on search and filters
    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = filterRole === 'All' || user.role === filterRole;
        const matchesStatus = filterStatus === 'All' || user.status === filterStatus;

        return matchesSearch && matchesRole && matchesStatus;
    });

    const handleUserAction = (userId, action) => {
        console.log(`${action} user ${userId}`);
        // In a real app, this would make an API call
        alert(`${action} action for user ${userId} - functionality coming soon!`);
    };

    // Pagination logic
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

    const goToPage = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    // Generate visible page numbers
    const visiblePages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
        visiblePages.push(i);
    }

    // Chart data
    const registrationData = {
        '7D': {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            data: [12, 19, 25, 32, 18, 28, 45]
        },
        '30D': {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            data: [120, 150, 180, 200]
        },
        '90D': {
            labels: ['Month 1', 'Month 2', 'Month 3'],
            data: [450, 520, 680]
        }
    };

    const barChartData = {
        labels: registrationData[selectedTimeframe].labels,
        datasets: [
            {
                label: 'Registrations',
                data: registrationData[selectedTimeframe].data,
                backgroundColor: 'rgba(139, 92, 246, 0.8)',
                borderColor: 'rgba(139, 92, 246, 1)',
                borderWidth: 1,
            },
        ],
    };


    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
            intersect: false,
        },
        plugins: {
            legend: {
                display: false,
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)',
                },
                ticks: {
                    color: '#a0a8c3',
                    maxTicksLimit: 6,
                },
            },
            x: {
                grid: {
                    color: 'rgba(255, 255, 255, 0.1)',
                },
                ticks: {
                    color: '#a0a8c3',
                    maxRotation: 0,
                },
            },
        },
    };


    return (
        <div className="user-management">
            {/* Header */}
            <div className="user-management-header">
                <div className="header-content">
                    <h1 className="page-title">User Management</h1>
                    <p className="page-subtitle">Manage users, roles, and permissions</p>
                </div>
                <div className="header-actions">
                    <button className="btn-primary">
                        <i className="bi bi-person-plus"></i>
                        Add User
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="metrics-grid">
                <div className="metric-card metric-card--purple">
                    <div className="metric-card__icon">
                        <i className="bi bi-people metric-icon"></i>
                    </div>
                    <div className="metric-card__content">
                        <h3 className="metric-title">Total Users</h3>
                        <div className="metric-value">8</div>
                        <div className="metric-change metric-change--positive">
                            <i className="bi bi-arrow-up"></i>
                            +12% from last month
                        </div>
                    </div>
                </div>
                <div className="metric-card metric-card--teal">
                    <div className="metric-card__icon">
                        <i className="bi bi-person-check metric-icon"></i>
                    </div>
                    <div className="metric-card__content">
                        <h3 className="metric-title">Active Users</h3>
                        <div className="metric-value">6</div>
                        <div className="metric-change metric-change--positive">
                            <i className="bi bi-arrow-up"></i>
                            +8% from last week
                        </div>
                    </div>
                </div>
                <div className="metric-card metric-card--blue">
                    <div className="metric-card__icon">
                        <i className="bi bi-person-plus metric-icon"></i>
                    </div>
                    <div className="metric-card__content">
                        <h3 className="metric-title">New This Month</h3>
                        <div className="metric-value">0</div>
                        <div className="metric-change metric-change--positive">
                            <i className="bi bi-arrow-up"></i>
                            +15% growth
                        </div>
                    </div>
                </div>
                <div className="metric-card metric-card--green">
                    <div className="metric-card__icon">
                        <i className="bi bi-graph-up metric-icon"></i>
                    </div>
                    <div className="metric-card__content">
                        <h3 className="metric-title">Active Rate</h3>
                        <div className="metric-value">75%</div>
                        <div className="metric-change metric-change--positive">
                            <i className="bi bi-clock"></i>
                            Last 24h
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="charts-section">
                <div className="chart-container chart-container--full">
                    <div className="chart-header">
                        <h3 className="chart-title">User Registration Trends</h3>
                        <div className="timeframe-selector">
                            {['7D', '30D', '90D'].map((period) => (
                                <button
                                    key={period}
                                    className={`timeframe-btn ${selectedTimeframe === period ? 'active' : ''}`}
                                    onClick={() => setSelectedTimeframe(period)}
                                >
                                    {period}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="chart-wrapper">
                        <Bar data={barChartData} options={chartOptions} />
                    </div>
                </div>
            </div>

            {/* System Alerts and Quick Actions Section */}
            <div className="alerts-actions-section">
                {/* System Alerts */}
                <div className="system-alerts-container">
                    <div className="alerts-header">
                        <h3 className="alerts-title">System Alerts</h3>
                        <div className="alerts-badge">3</div>
                    </div>
                    <div className="alerts-list">
                        <div className="alert-item alert-item--warning">
                            <div className="alert-content">
                                <div className="alert-title">User Registration Alert</div>
                                <div className="alert-description">New user registrations require approval</div>
                            </div>
                            <div className="alert-timestamp">5 minutes ago</div>
                        </div>
                        <div className="alert-item alert-item--success">
                            <div className="alert-content">
                                <div className="alert-title">Backup Complete</div>
                                <div className="alert-description">System backup completed successfully</div>
                            </div>
                            <div className="alert-timestamp">1 hour ago</div>
                        </div>
                        <div className="alert-item alert-item--info">
                            <div className="alert-content">
                                <div className="alert-title">Maintenance Notice</div>
                                <div className="alert-description">Database maintenance scheduled for tonight</div>
                            </div>
                            <div className="alert-timestamp">2 hours ago</div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="quick-actions-container">
                    <div className="actions-header">
                        <h3 className="actions-title">Quick Actions</h3>
                    </div>
                    <div className="actions-layout">
                        <div className="actions-column">
                            <button className="action-link action-link--purple">
                                <i className="bi bi-person-plus"></i>
                                <span>Add User</span>
                            </button>
                            <button className="action-link action-link--green">
                                <i className="bi bi-upload"></i>
                                <span>Export</span>
                            </button>
                        </div>
                        <div className="actions-column">
                            <button className="action-link action-link--blue">
                                <i className="bi bi-download"></i>
                                <span>Import</span>
                            </button>
                            <button className="action-link action-link--orange">
                                <i className="bi bi-envelope"></i>
                                <span>Invites</span>
                            </button>
                        </div>
                    </div>
                    <div className="actions-full-width">
                        <button className="action-link action-link--grey action-link--full">
                            <i className="bi bi-file-earmark-text"></i>
                            <span>Generate Report</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Users Directory Section */}
            <div className="card-header">
                <div className="row align-items-center">
                    <div className="col">
                        <h5 className="card-title mb-0 users-directory-title">Users Directory</h5>
                    </div>
                    <div className="col-auto">
                        <div className="d-flex gap-2">
                            {/* Search */}
                            <div className="position-relative">
                                <input
                                    type="search"
                                    className="form-control form-control-sm"
                                    placeholder="Search users..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    style={{ width: '200px' }}
                                />
                                <i className="bi bi-search position-absolute top-50 end-0 translate-middle-y me-2 text-muted"></i>
                            </div>

                            {/* Status Filter */}
                            <select
                                className="form-select form-select-sm"
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                style={{ width: '150px' }}
                            >
                                <option value="All">All Status</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                                <option value="Pending">Pending</option>
                            </select>

                            {/* Role Filter */}
                            <select
                                className="form-select form-select-sm"
                                value={filterRole}
                                onChange={(e) => setFilterRole(e.target.value)}
                                style={{ width: '150px' }}
                            >
                                <option value="All">All Roles</option>
                                <option value="Admin">Admin</option>
                                <option value="User">User</option>
                                <option value="Moderator">Moderator</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="users-table-container">
                <div className="table-wrapper">
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th>User</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Join Date</th>
                                <th>Last Login</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedUsers.map((user) => (
                                <tr key={user.id}>
                                    <td>
                                        <div className="user-info">
                                            <div className="user-avatar">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div className="user-details">
                                                <div className="user-name">{user.name}</div>
                                                <div className="user-email">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`role-badge role-${user.role.toLowerCase()}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        <span className={`status-badge status-${user.status.toLowerCase()}`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td>{user.joinDate}</td>
                                    <td>{user.lastLogin}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                className="action-btn edit"
                                                onClick={() => handleUserAction(user.id, 'Edit')}
                                                title="Edit User"
                                            >
                                                <i className="bi bi-pencil"></i>
                                            </button>
                                            <button
                                                className="action-btn delete"
                                                onClick={() => handleUserAction(user.id, 'Delete')}
                                                title="Delete User"
                                            >
                                                <i className="bi bi-trash"></i>
                                            </button>
                                            <button
                                                className="action-btn view"
                                                onClick={() => handleUserAction(user.id, 'View')}
                                                title="View Details"
                                            >
                                                <i className="bi bi-eye"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="pagination-container">
                    <div className="pagination-info">
                        Showing <span className="pagination-number">{(currentPage - 1) * itemsPerPage + 1}</span> to
                        <span className="pagination-number"> {Math.min(currentPage * itemsPerPage, filteredUsers.length)}</span> of
                        <span className="pagination-number"> {filteredUsers.length}</span> results
                    </div>
                    <nav className="pagination-nav">
                        <ul className="pagination-list">
                            <li className={`pagination-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                <button
                                    className="pagination-link"
                                    onClick={() => goToPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                >
                                    Previous
                                </button>
                            </li>
                            {visiblePages.map((page) => (
                                <li key={page} className={`pagination-item ${page === currentPage ? 'active' : ''}`}>
                                    <button
                                        className="pagination-link"
                                        onClick={() => goToPage(page)}
                                    >
                                        {page}
                                    </button>
                                </li>
                            ))}
                            <li className={`pagination-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                <button
                                    className="pagination-link"
                                    onClick={() => goToPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                >
                                    Next
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
