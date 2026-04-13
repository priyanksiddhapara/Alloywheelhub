import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Nav } from 'react-bootstrap';
import { FaTachometerAlt, FaBoxes, FaShoppingCart, FaUsers, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const AdminSidebar = ({ isOpen }) => {
  const { adminLogout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/admin/dashboard', name: 'Dashboard', icon: <FaTachometerAlt /> },
    { path: '/admin/products', name: 'Products', icon: <FaBoxes /> },
    { path: '/admin/orders', name: 'Orders', icon: <FaShoppingCart /> },
    { path: '/admin/users', name: 'Users', icon: <FaUsers /> },
  ];

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  return (
    <div className="d-flex flex-column h-100 bg-dark text-white">
      <div className="d-flex align-items-center justify-content-center border-bottom border-secondary py-3" style={{ minHeight: 64 }}>
        {isOpen
          ? <span className="fw-bold fs-5">Alloy<span className="text-danger">Hub</span></span>
          : <span className="fw-bold text-danger fs-4">AH</span>
        }
      </div>

      <Nav className="flex-column flex-grow-1 mt-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `d-flex align-items-center px-3 py-3 text-decoration-none text-light ${isActive ? 'bg-secondary border-end border-danger border-3' : ''}`
            }
          >
            <span className="fs-5">{item.icon}</span>
            {isOpen && <span className="ms-3 small">{item.name}</span>}
          </NavLink>
        ))}
      </Nav>

      <div className="border-top border-secondary p-3">
        <button onClick={handleLogout} className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center gap-2">
          <FaSignOutAlt />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
