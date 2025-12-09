import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Topbar.module.scss';

const Topbar = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.topbar}>
      <div className={styles.leftSection}>
        <button className={styles.backButton} onClick={() => navigate(-1)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <img src="/logo.svg" alt="AMRUTAM Logo" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          <span className={styles.logoText}>AMRUTAM</span>
        </div>
      </div>
      <div className={styles.rightSection}>
        <div className={styles.userInfo}>
          <div className={styles.userDetails}>
            <div className={styles.userName}>Name</div>
            <div className={styles.userRole}>Department</div>
          </div>
          <div className={styles.userAvatar}>
            <img src="/admin.png" alt="User Avatar" onError={(e) => { 
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '<div class="avatar-placeholder"></div>';
            }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;

