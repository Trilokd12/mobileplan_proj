import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

// Component to handle the top navigation and branding
const MainLayout = ({ children }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('userToken');
        // Navigate to the login page and replace history entry
        navigate('/', { replace: true }); 
        window.location.reload(); // Force full app reset
    };

    const navItems = [
        { path: "/dashboard", label: "Dashboard" },
        { path: "/profile", label: "My Account" },
        { path: "/plans", label: "Plans" },
        { path: "/compare", label: "Compare Plans" },
        { path: "/orders", label: "Order History" },
    ];

    return (
        <div className="d-flex flex-column min-vh-100">
            {/* --- Top Navbar --- */}
            <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm py-2">
                <div className="container-fluid">
                    
                    {/* LinkTel Brand Name */}
                    <Link className="navbar-brand fw-bold fs-4 text-primary me-5" to="/dashboard">
                        LinkTel
                    </Link>
                    
                    {/* Navigation Links */}
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            {navItems.map(item => (
                                <li className="nav-item" key={item.path}>
                                    <NavLink 
                                        className="nav-link fw-semibold mx-2" 
                                        to={item.path}
                                    >
                                        {item.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Side Icons and User */}
                    <div className="d-flex align-items-center">
                        <input 
                            type="search" 
                            placeholder="Search for plans or features..." 
                            className="form-control form-control-sm me-3" 
                            style={{ width: '250px', borderRadius: '20px' }} 
                        />
                        {/* Placeholder Icons (Notifications, Cart, User Avatar) */}
                        <i className="bi bi-bell me-3 fs-5 text-muted"></i>
                        <i className="bi bi-cart me-3 fs-5 text-muted"></i>
                        <i className="bi bi-person-circle fs-4 text-primary me-2"></i>
                        
                        <button className="btn btn-sm btn-outline-danger" onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            {/* --- Main Content Area --- */}
            <main className="container-fluid flex-grow-1 py-4" style={{ backgroundColor: '#f9fafc' }}>
                {children}
            </main>

            {/* Placeholder Footer */}
            <footer className="footer bg-light border-top text-muted small p-3 text-center">
                © 2025 LinkTel - Product | Resources | Company
            </footer>
        </div>
    );
};

export default MainLayout;