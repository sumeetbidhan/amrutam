import React from 'react';
import styles from './UnderConstruction.module.scss';

const UnderConstruction = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Under Construction</h1>
        <p className={styles.message}>
          This page is currently under development. Please check back later.
        </p>
      </div>
    </div>
  );
};

export default UnderConstruction;

