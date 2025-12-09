import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Steps.module.scss';

const Step1General = ({ data, onUpdate, onNext }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    ingredientName: data?.ingredientName || '',
    scientificName: data?.scientificName || '',
    sanskritName: data?.sanskritName || '',
    description: data?.description || '',
    image: data?.image || null,
    imagePreview: data?.imagePreview || null
  });

  useEffect(() => {
    onUpdate(formData);
  }, [formData, onUpdate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          image: reader.result,
          imagePreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setFormData(prev => ({
      ...prev,
      image: null,
      imagePreview: null
    }));
  };

  const handleSave = () => {
    // Save is already handled by onUpdate in useEffect
    // This can be used for additional save logic if needed
    console.log('Step 1 data saved');
  };

  return (
    <div className={styles.stepContainer}>
      <h2 className={styles.stepTitle}>General Information</h2>

      <div className={styles.formGrid}>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Ingredient Name <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            name="ingredientName"
            value={formData.ingredientName}
            onChange={handleChange}
            className={styles.input}
            placeholder="Label"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Scientific Name <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            name="scientificName"
            value={formData.scientificName}
            onChange={handleChange}
            className={styles.input}
            placeholder="Label"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Sanskrit Name <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            name="sanskritName"
            value={formData.sanskritName}
            onChange={handleChange}
            className={styles.input}
            placeholder="Label"
            required
          />
        </div>
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>
          Description <span className={styles.required}>*</span>
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={styles.textarea}
          placeholder="description. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been."
          rows="4"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>Upload Image</label>
        <div className={`${styles.imageUploadArea} ${formData.imagePreview ? styles.hasImage : ''}`}>
          {formData.imagePreview ? (
            <div className={styles.imagePreviewContainer}>
              <img src={formData.imagePreview} alt="Preview" className={styles.previewImage} />
              <button
                type="button"
                onClick={handleRemoveImage}
                className={styles.removeImageButton}
              >
                ✕
              </button>
            </div>
          ) : (
            <label className={styles.uploadLabel}>
              <span className={styles.uploadText}>Upload Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
            </label>
          )}
        </div>
      </div>

      <div className={styles.buttonGroup}>
        <button type="button" className={styles.saveButton} onClick={handleSave}>
          Save
        </button>
        <button type="button" className={styles.nextButton} onClick={onNext}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Step1General;

