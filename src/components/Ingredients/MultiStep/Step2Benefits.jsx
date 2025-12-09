import React, { useState, useEffect } from 'react';
import styles from './Steps.module.scss';

const Step2Benefits = ({ data, onUpdate }) => {
  const [whyToUse, setWhyToUse] = useState(data?.whyToUse || ['', '']);
  const [prakritiImpact, setPrakritiImpact] = useState(data?.prakritiImpact || {
    vata: 'Select',
    vataReason: '',
    kapha: 'Select',
    kaphaReason: '',
    pitta: 'Select',
    pittaReason: ''
  });
  const [benefits, setBenefits] = useState(data?.benefits || [
    { emoji: '❤️', text: '' },
    { emoji: '', text: '' }
  ]);

  useEffect(() => {
    onUpdate({ whyToUse, prakritiImpact, benefits });
  }, [whyToUse, prakritiImpact, benefits, onUpdate]);

  const handleWhyToUseChange = (index, value) => {
    const updated = [...whyToUse];
    updated[index] = value;
    setWhyToUse(updated);
  };

  const addWhyToUse = () => {
    setWhyToUse([...whyToUse, '']);
  };

  const removeWhyToUse = (index) => {
    setWhyToUse(whyToUse.filter((_, i) => i !== index));
  };

  const handlePrakritiChange = (field, value) => {
    setPrakritiImpact(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBenefitChange = (index, field, value) => {
    const updated = [...benefits];
    updated[index] = { ...updated[index], [field]: value };
    setBenefits(updated);
  };

  const addBenefit = () => {
    setBenefits([...benefits, { emoji: '', text: '' }]);
  };

  const removeBenefit = (index) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const openEmojiPicker = (index) => {
    // Simple emoji picker - in production, use a proper emoji picker library
    const emoji = prompt('Enter emoji:');
    if (emoji) {
      handleBenefitChange(index, 'emoji', emoji);
    }
  };

  return (
    <div className={styles.stepContainer}>
      <h2 className={styles.stepTitle}>Benefits</h2>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Why To Use?</h3>
        {whyToUse.map((item, index) => (
          <div key={index} className={styles.dynamicItem}>
            <input
              type="text"
              value={item}
              onChange={(e) => handleWhyToUseChange(index, e.target.value)}
              className={styles.input}
              placeholder={index === whyToUse.length - 1 ? "Enter Here" : "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been."}
            />
            <button
              type="button"
              onClick={() => removeWhyToUse(index)}
              className={styles.removeButton}
            >
              ✕
            </button>
          </div>
        ))}
        <button type="button" onClick={addWhyToUse} className={styles.addButton}>
          Add Another Items
        </button>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Prakriti Impact</h3>
        <div className={styles.prakritiGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Vata <span className={styles.required}>*</span>
            </label>
            <select
              value={prakritiImpact.vata}
              onChange={(e) => handlePrakritiChange('vata', e.target.value)}
              className={styles.select}
            >
              <option>Select</option>
              <option>Balanced</option>
              <option>Mildly Increasing</option>
              <option>Unbalanced</option>
              <option>Aggravate</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              Kapha <span className={styles.required}>*</span>
            </label>
            <select
              value={prakritiImpact.kapha}
              onChange={(e) => handlePrakritiChange('kapha', e.target.value)}
              className={styles.select}
            >
              <option>Select</option>
              <option>Balanced</option>
              <option>Mildly Increasing</option>
              <option>Unbalanced</option>
              <option>Aggravate</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              Pitta <span className={styles.required}>*</span>
            </label>
            <select
              value={prakritiImpact.pitta}
              onChange={(e) => handlePrakritiChange('pitta', e.target.value)}
              className={styles.select}
            >
              <option>Select</option>
              <option>Balanced</option>
              <option>Mildly Increasing</option>
              <option>Unbalanced</option>
              <option>Aggravate</option>
            </select>
          </div>
        </div>
        <div className={styles.prakritiGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Vata Reason</label>
            <input
              type="text"
              value={prakritiImpact.vataReason}
              onChange={(e) => handlePrakritiChange('vataReason', e.target.value)}
              className={styles.input}
              placeholder="Type here..."
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Kapha Reason</label>
            <input
              type="text"
              value={prakritiImpact.kaphaReason}
              onChange={(e) => handlePrakritiChange('kaphaReason', e.target.value)}
              className={styles.input}
              placeholder="Type here..."
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Pitta Reason</label>
            <input
              type="text"
              value={prakritiImpact.pittaReason}
              onChange={(e) => handlePrakritiChange('pittaReason', e.target.value)}
              className={styles.input}
              placeholder="Type here..."
            />
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Benefits</h3>
        {benefits.map((benefit, index) => (
          <div key={index} className={styles.benefitItem}>
            <button
              type="button"
              onClick={() => openEmojiPicker(index)}
              className={styles.emojiContainer}
            >
              {benefit.emoji ? (
                <span className={styles.emoji}>{benefit.emoji}</span>
              ) : (
                <div className={styles.emojiButtonContent}>
                  <img src="/addEmoji.png" alt="Add Emoji" className={styles.emojiIcon} onError={(e) => { e.target.style.display = 'none'; }} />
                  <span className={styles.emojiButtonText}>Add Emoji</span>
                </div>
              )}
            </button>
            <input
              type="text"
              value={benefit.text}
              onChange={(e) => handleBenefitChange(index, 'text', e.target.value)}
              className={styles.benefitInput}
              placeholder="Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been."
            />
            <button
              type="button"
              onClick={() => removeBenefit(index)}
              className={styles.removeButton}
            >
              <img 
                src="/cross.png" 
                alt="Remove" 
                className={styles.removeIcon} 
                onError={(e) => { 
                  e.target.style.display = 'none';
                  if (!e.target.nextSibling) {
                    const span = document.createElement('span');
                    span.textContent = '✕';
                    span.style.color = '#39663A';
                    span.style.fontSize = '18px';
                    e.target.parentElement.appendChild(span);
                  }
                }} 
              />
            </button>
          </div>
        ))}
        <button type="button" onClick={addBenefit} className={styles.addButton}>
          Add Another Items
        </button>
      </div>
    </div>
  );
};

export default Step2Benefits;

