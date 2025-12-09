import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './Sidebar.module.scss';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState(['ingredients']);

  const iconMap = {
    'dashboard': '/dashboard.png',
    'doctor': '/doctor.png',
    'patients': '/patients.png',
    'appointment': '/appointment.png',
    'specialties': '/specialities.png',
    'ingredients': '/specialities.png',
    'ingredients-list': '/ingredientsList.png',
    'add-ingredients': '/ingredientsList01.png',
    'coupons': '/specialities.png',
    'concerns': '/appointment.png',
    'referral': '/appointment.png',
    'customization': '/appointment.png',
    'wallet': '/appointment.png',
    'refund': '/appointment.png'
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', path: '/' },
    { id: 'doctors', label: 'Doctor', icon: 'doctor', path: '/doctors' },
    { id: 'patients', label: 'Patients', icon: 'patients', path: '/patients' },
    { id: 'appointments', label: 'Appointment', icon: 'appointment', path: '/appointments' },
    { id: 'specialties', label: 'Specialties', icon: 'specialties', path: '/specialties' },
    {
      id: 'ingredients',
      label: 'Ingredients',
      icon: 'ingredients',
      path: '/ingredients',
      subItems: [
        { label: 'Ingredients List', path: '/ingredients', icon: 'ingredients-list' },
        { label: 'Add Ingredients', path: '/ingredients/add', icon: 'add-ingredients' }
      ]
    },
    { id: 'coupons', label: 'Coupons', icon: 'coupons', path: '/coupons' },
    { id: 'concerns', label: 'Concerns', icon: 'concerns', path: '/concerns' },
    { id: 'referral', label: 'Referral', icon: 'referral', path: '/referral' },
    { id: 'customization', label: 'Customization', icon: 'customization', path: '/customization' },
    { id: 'wallet', label: 'Wallet', icon: 'wallet', path: '/wallet' },
    { id: 'refund', label: 'Refund', icon: 'refund', path: '/refund' }
  ];

  const toggleExpand = (itemId) => {
    if (expandedItems.includes(itemId)) {
      setExpandedItems(expandedItems.filter(id => id !== itemId));
    } else {
      setExpandedItems([...expandedItems, itemId]);
    }
  };

  const handleNavigation = (path, itemId) => {
    if (itemId === 'ingredients') {
      toggleExpand(itemId);
    } else if (itemId !== 'ingredients') {
      navigate(path);
    }
  };

  const handleSubItemClick = (path) => {
    navigate(path);
  };

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const isParentActive = (item) => {
    if (item.subItems) {
      return item.subItems.some(subItem => isActive(subItem.path));
    }
    return isActive(item.path);
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.menuTitle}>Menu</div>
      <ul className={styles.menuList}>
        {menuItems.map((item) => (
          <li key={item.id} className={styles.menuItem}>
            <div
              className={`${styles.menuLink} ${isParentActive(item) ? styles.active : ''}`}
              onClick={() => handleNavigation(item.path, item.id)}
            >
              <span className={styles.icon}>
                <img src={iconMap[item.icon]} alt={item.label} onError={(e) => { e.target.style.display = 'none'; }} />
              </span>
              <span className={styles.label}>{item.label}</span>
              <span className={styles.arrow}>
                {item.subItems ? (
                  <img 
                    src={expandedItems.includes(item.id) ? '/arrowsDown.png' : '/arrow.png'} 
                    alt={expandedItems.includes(item.id) ? 'Collapse' : 'Expand'}
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                ) : (
                  <img 
                    src="/arrow.png" 
                    alt="Arrow"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                )}
              </span>
            </div>
            {item.subItems && expandedItems.includes(item.id) && (
              <ul className={styles.subMenu}>
                {item.subItems.map((subItem) => (
                  <li key={subItem.path}>
                    <div
                      className={`${styles.subMenuItem} ${isActive(subItem.path) ? styles.active : ''}`}
                      onClick={() => handleSubItemClick(subItem.path)}
                    >
                      <span className={styles.subIcon}>
                        <img src={iconMap[subItem.icon]} alt={subItem.label} onError={(e) => { e.target.style.display = 'none'; }} />
                      </span>
                      <span>{subItem.label}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;

