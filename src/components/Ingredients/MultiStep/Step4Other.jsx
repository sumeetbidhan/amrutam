import React, { useState, useEffect } from 'react';
import styles from './Steps.module.scss';

const Step4Other = ({ data, onUpdate }) => {
  const [therapeuticUses, setTherapeuticUses] = useState(data?.therapeuticUses || ['']);
  const [plantParts, setPlantParts] = useState(data?.plantParts || [
    { part: 'Select', description: '' }
  ]);
  const [bestCombinedWith, setBestCombinedWith] = useState(data?.bestCombinedWith || '');
  const [geographicalLocations, setGeographicalLocations] = useState(data?.geographicalLocations || '');

  useEffect(() => {
    onUpdate({ therapeuticUses, plantParts, bestCombinedWith, geographicalLocations });
  }, [therapeuticUses, plantParts, bestCombinedWith, geographicalLocations, onUpdate]);

  const handleTherapeuticUseChange = (index, value) => {
    const updated = [...therapeuticUses];
    updated[index] = value;
    setTherapeuticUses(updated);
  };

  const addTherapeuticUse = () => {
    setTherapeuticUses([...therapeuticUses, '']);
  };

  const removeTherapeuticUse = (index) => {
    setTherapeuticUses(therapeuticUses.filter((_, i) => i !== index));
  };

  const handlePlantPartChange = (index, field, value) => {
    const updated = [...plantParts];
    updated[index] = { ...updated[index], [field]: value };
    setPlantParts(updated);
  };

  const addPlantPart = () => {
    setPlantParts([...plantParts, { part: 'Select', description: '' }]);
  };

  const removePlantPart = (index) => {
    setPlantParts(plantParts.filter((_, i) => i !== index));
  };

  return (
    <div className={styles.stepContainer}>
      <h2 className={styles.stepTitle}>Other</h2>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Plant Parts And Its Purpose</h3>

        <div className={styles.inlineGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Plant Part <span className={styles.required}>*</span>
            </label>
            <select
              value={plantParts[0]?.part || 'Select'}
              onChange={(e) => handlePlantPartChange(0, 'part', e.target.value)}
              className={`${styles.select} ${styles.plantPartSelectBox}`}
            >
              <option>Select</option>
              <option>Leaf</option>
              <option>Root</option>
              <option>Root Bark</option>
              <option>Bark</option>
              <option>Fruits</option>
              <option>Juice/Extract</option>
              <option>Pulp</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              Description <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              value={plantParts[0]?.description || ''}
              onChange={(e) => handlePlantPartChange(0, 'description', e.target.value)}
              className={styles.input}
              placeholder="Type here..."
            />
          </div>
        </div>

        <div className={styles.rowActions}>
          <button type="button" onClick={addPlantPart} className={styles.addPlantButton}>
            <span className={styles.circleIcon}>+</span>
            <span>Add</span>
          </button>
          <button
            type="button"
            onClick={() => plantParts.length > 1 && removePlantPart(plantParts.length - 1)}
            className={styles.removePlantButton}
          >
            <span className={styles.circleIcon}>×</span>
          </button>
        </div>

        {plantParts.length > 0 && (
          <div className={styles.tableContainer}>
            <div className={styles.tableHeader}>
              <span>Type</span>
              <span>Description</span>
            </div>
            <div className={styles.tableBody}>
              {plantParts.map((item, idx) => (
                <div key={idx} className={styles.tableRow}>
                  <span className={styles.tableType}>{item.part}</span>
                  <span className={styles.tableDescription}>
                    {item.description || 'Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem...'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Therapeutic Uses</h3>
        {therapeuticUses.map((use, index) => (
          <div key={index} className={styles.dynamicItem}>
            <input
              type="text"
              value={use}
              onChange={(e) => handleTherapeuticUseChange(index, e.target.value)}
              className={styles.input}
              placeholder="Enter therapeutic use"
            />
            <button
              type="button"
              onClick={() => removeTherapeuticUse(index)}
              className={styles.removeButton}
            >
              <img src="/cross.png" alt="Remove" className={styles.removeIcon} onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'inline'; }} />
              <span style={{ display: 'none' }}>✕</span>
            </button>
          </div>
        ))}
        <button type="button" onClick={addTherapeuticUse} className={styles.addButton}>
          Add Another Items
        </button>
      </div>

      <div className={styles.section}>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Best Combined With <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            value={bestCombinedWith}
            onChange={(e) => setBestCombinedWith(e.target.value)}
            className={styles.input}
            placeholder="Type here..."
            required
          />
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Geographical Locations <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            value={geographicalLocations}
            onChange={(e) => setGeographicalLocations(e.target.value)}
            className={styles.input}
            placeholder="Type here..."
            required
          />
        </div>
      </div>
    </div>
  );
};

export default Step4Other;

