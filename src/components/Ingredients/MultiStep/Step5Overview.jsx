import React from 'react';
import styles from './Steps.module.scss';

const Step5Overview = ({ allData }) => {
  const initData = JSON.parse(localStorage.getItem('ingredient_init_data') || '{}');
  const step1 = allData?.step1 || {};
  const step2 = allData?.step2 || {};
  const step3 = allData?.step3 || {};
  const step4 = allData?.step4 || {};

  return (
    <div className={styles.stepContainer}>
      <h2 className={styles.stepTitle}>Overview</h2>

      {(step1.imagePreview || initData.image) && (
        <div className={styles.overviewHero}>
          <img src={step1.imagePreview || initData.image} alt="Ingredient" className={styles.overviewHeroImage} />
        </div>
      )}

      <div className={styles.overviewSection}>
        <h3 className={styles.overviewSectionTitle}>General Information</h3>
        <div className={styles.overviewGrid}>
          <div className={styles.overviewItem}>
            <span className={styles.overviewLabel}>Specialty Name:</span>
            <span className={styles.overviewValue}>{initData.specialtyName || 'N/A'}</span>
          </div>
          <div className={styles.overviewItem}>
            <span className={styles.overviewLabel}>Ingredient Name:</span>
            <span className={styles.overviewValue}>{step1.ingredientName || 'N/A'}</span>
          </div>
          <div className={styles.overviewItem}>
            <span className={styles.overviewLabel}>Scientific Name:</span>
            <span className={styles.overviewValue}>{step1.scientificName || 'N/A'}</span>
          </div>
          <div className={styles.overviewItem}>
            <span className={styles.overviewLabel}>Sanskrit Name:</span>
            <span className={styles.overviewValue}>{step1.sanskritName || 'N/A'}</span>
          </div>
          <div className={styles.overviewItem}>
            <span className={styles.overviewLabel}>Status:</span>
            <span className={styles.overviewValue}>{initData.status || 'N/A'}</span>
          </div>
        </div>
        {step1.imagePreview && (
          <div className={styles.overviewImage}>
            <img src={step1.imagePreview} alt="Ingredient" />
          </div>
        )}
      </div>

      {step2.whyToUse && step2.whyToUse.length > 0 && (
        <div className={styles.overviewSection}>
          <h3 className={styles.overviewSectionTitle}>Why To Use?</h3>
          <ul className={styles.overviewList}>
            {step2.whyToUse.map((item, index) => (
              <li key={index}>{item || 'N/A'}</li>
            ))}
          </ul>
        </div>
      )}

      {step2.prakritiImpact && (
        <div className={styles.overviewSection}>
          <h3 className={styles.overviewSectionTitle}>Prakriti Impact</h3>
          <div className={styles.overviewGrid}>
            <div className={styles.overviewItem}>
              <span className={styles.overviewLabel}>Vata:</span>
              <span className={styles.overviewValue}>
                {step2.prakritiImpact.vata} - {step2.prakritiImpact.vataReason || 'none'}
              </span>
            </div>
            <div className={styles.overviewItem}>
              <span className={styles.overviewLabel}>Kapha:</span>
              <span className={styles.overviewValue}>
                {step2.prakritiImpact.kapha} - {step2.prakritiImpact.kaphaReason || 'none'}
              </span>
            </div>
            <div className={styles.overviewItem}>
              <span className={styles.overviewLabel}>Pitta:</span>
              <span className={styles.overviewValue}>
                {step2.prakritiImpact.pitta} - {step2.prakritiImpact.pittaReason || 'none'}
              </span>
            </div>
          </div>
        </div>
      )}

      {step2.benefits && step2.benefits.length > 0 && (
        <div className={styles.overviewSection}>
          <h3 className={styles.overviewSectionTitle}>Benefits</h3>
          <ul className={styles.overviewList}>
            {step2.benefits.map((benefit, index) => (
              <li key={index}>
                {benefit.emoji} {benefit.text || 'N/A'}
              </li>
            ))}
          </ul>
        </div>
      )}

      {step3.ayurvedicProperties && (
        <div className={styles.overviewSection}>
          <h3 className={styles.overviewSectionTitle}>Ayurvedic Properties</h3>
          <div className={styles.overviewGrid}>
            <div className={styles.overviewItem}>
              <span className={styles.overviewLabel}>Rasa:</span>
              <span className={styles.overviewValue}>{step3.ayurvedicProperties.rasa || 'N/A'}</span>
            </div>
            <div className={styles.overviewItem}>
              <span className={styles.overviewLabel}>Veerya:</span>
              <span className={styles.overviewValue}>{step3.ayurvedicProperties.veerya || 'N/A'}</span>
            </div>
            <div className={styles.overviewItem}>
              <span className={styles.overviewLabel}>Guna:</span>
              <span className={styles.overviewValue}>{step3.ayurvedicProperties.guna || 'N/A'}</span>
            </div>
            <div className={styles.overviewItem}>
              <span className={styles.overviewLabel}>Vipaka:</span>
              <span className={styles.overviewValue}>{step3.ayurvedicProperties.vipaka || 'N/A'}</span>
            </div>
          </div>
        </div>
      )}

      {step3.formulations && step3.formulations.length > 0 && (
        <div className={styles.overviewSection}>
          <h3 className={styles.overviewSectionTitle}>Important Formulations</h3>
          <ul className={styles.overviewList}>
            {step3.formulations.map((formulation, index) => (
              <li key={index}>{formulation || 'N/A'}</li>
            ))}
          </ul>
        </div>
      )}

      {step4.therapeuticUses && step4.therapeuticUses.length > 0 && (
        <div className={styles.overviewSection}>
          <h3 className={styles.overviewSectionTitle}>Therapeutic Uses</h3>
          <ul className={styles.overviewList}>
            {step4.therapeuticUses.map((use, index) => (
              <li key={index}>{use || 'N/A'}</li>
            ))}
          </ul>
        </div>
      )}

      {step4.plantParts && step4.plantParts.length > 0 && (
        <div className={styles.overviewSection}>
          <h3 className={styles.overviewSectionTitle}>Plant Parts and Purpose</h3>
          <ul className={styles.overviewList}>
            {step4.plantParts.map((part, index) => (
              <li key={index}>
                <strong>{part.part}:</strong> {part.description || 'N/A'}
              </li>
            ))}
          </ul>
        </div>
      )}

      {step4.bestCombinedWith && (
        <div className={styles.overviewSection}>
          <h3 className={styles.overviewSectionTitle}>Best Combined With</h3>
          <p className={styles.overviewText}>{step4.bestCombinedWith}</p>
        </div>
      )}

      {step4.geographicalLocations && (
        <div className={styles.overviewSection}>
          <h3 className={styles.overviewSectionTitle}>Geographical Locations</h3>
          <p className={styles.overviewText}>{step4.geographicalLocations}</p>
        </div>
      )}
    </div>
  );
};

export default Step5Overview;

