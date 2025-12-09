import React, { useState, useEffect } from 'react';
import styles from './Steps.module.scss';

const Step3Properties = ({ data, onUpdate }) => {
  const [ayurvedicProperties, setAyurvedicProperties] = useState(data?.ayurvedicProperties || {
    rasa: '',
    veerya: '',
    guna: '',
    vipaka: ''
  });
  const [formulations, setFormulations] = useState(data?.formulations || ['', '', '', '']);
  const [therapeuticUses, setTherapeuticUses] = useState(data?.therapeuticUses || ['']);

  useEffect(() => {
    onUpdate({ ayurvedicProperties, formulations, therapeuticUses });
  }, [ayurvedicProperties, formulations, therapeuticUses, onUpdate]);

  const handlePropertyChange = (field, value) => {
    setAyurvedicProperties(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFormulationChange = (index, value) => {
    const updated = [...formulations];
    updated[index] = value;
    setFormulations(updated);
  };

  const addFormulation = () => {
    setFormulations([...formulations, '']);
  };

  const removeFormulation = (index) => {
    setFormulations(formulations.filter((_, i) => i !== index));
  };

  const handleTherapeuticChange = (index, value) => {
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

  return (
    <div className={styles.stepContainer}>
      <h2 className={styles.stepTitle}>Properties</h2>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Ayurvedic Properties</h3>
        <div className={styles.propertiesGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Rasa <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              value={ayurvedicProperties.rasa}
              onChange={(e) => handlePropertyChange('rasa', e.target.value)}
              className={styles.input}
              placeholder="Type here..."
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              Veerya <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              value={ayurvedicProperties.veerya}
              onChange={(e) => handlePropertyChange('veerya', e.target.value)}
              className={styles.input}
              placeholder="Type here..."
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              Guna <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              value={ayurvedicProperties.guna}
              onChange={(e) => handlePropertyChange('guna', e.target.value)}
              className={styles.input}
              placeholder="Type here..."
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              Vipaka <span className={styles.required}>*</span>
            </label>
            <input
              type="text"
              value={ayurvedicProperties.vipaka}
              onChange={(e) => handlePropertyChange('vipaka', e.target.value)}
              className={styles.input}
              placeholder="Type here..."
              required
            />
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Important Formulations</h3>
        {formulations.map((formulation, index) => (
          <div key={index} className={styles.formulationItem}>
            <button type="button" className={styles.uploadBox}>
              <div className={styles.uploadBoxContent}>
                <img src="/uploadIcon.png" alt="Upload icon" className={styles.uploadIcon} onError={(e) => { e.target.style.display = 'none'; }} />
                <span className={styles.uploadBoxText}>Upload icon</span>
              </div>
            </button>
            <input
              type="text"
              value={formulation}
              onChange={(e) => handleFormulationChange(index, e.target.value)}
              className={styles.formulationInput}
              placeholder="Lorem Ipsum"
            />
            <button
              type="button"
              onClick={() => removeFormulation(index)}
              className={styles.removeButton}
            >
              <img src="/cross.png" alt="Remove" className={styles.removeIcon} onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'inline'; }} />
              <span style={{ display: 'none' }}>✕</span>
            </button>
          </div>
        ))}
        <button type="button" onClick={addFormulation} className={styles.addButton}>
          Add Another Items
        </button>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Therapeutic Uses</h3>
        {therapeuticUses.map((item, index) => (
          <div key={index} className={styles.therapeuticItem}>
            <input
              type="text"
              value={item}
              onChange={(e) => handleTherapeuticChange(index, e.target.value)}
              className={styles.therapeuticInput}
              placeholder="Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been."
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
    </div>
  );
};

export default Step3Properties;

