import React from 'react';
import styles from './Dashboard.module.scss';

const Dashboard = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.message}>Welcome to AMRUTAM Admin Panel</p>
      </div>
    </div>
  );
};

export default Dashboard;

