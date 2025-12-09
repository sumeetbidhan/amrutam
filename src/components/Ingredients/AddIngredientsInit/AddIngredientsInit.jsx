import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AddIngredientsInit.module.scss';

const AddIngredientsInit = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    specialtyName: '',
    specialtyDescription: '',
    status: 'In Active',
    attachment: null,
    attachmentPreview: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          attachment: reader.result,
          attachmentPreview: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = () => {
    setFormData({
      specialtyName: '',
      specialtyDescription: '',
      status: 'In Active',
      attachment: null,
      attachmentPreview: null
    });
  };

  const handleSaveAndContinue = () => {
    // Save initial data to localStorage
    localStorage.setItem('ingredient_init_data', JSON.stringify(formData));
    // Navigate to multi-step form
    navigate('/ingredients/add/steps');
  };

  return (
    <div className={styles.container}>
      <div className={styles.breadcrumbs}>
        <span className={styles.breadcrumbItem}>Ingredients</span>
        <span className={styles.separator}>›</span>
        <span className={styles.breadcrumbActive}>Add Ingredients</span>
      </div>

      <div className={styles.formContainer}>
        <h1 className={styles.formTitle}>Add Ingredients</h1>
        
        <div className={styles.formLayout}>
          <div className={styles.leftColumn}>
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Specialty Name <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                name="specialtyName"
                value={formData.specialtyName}
                onChange={handleChange}
                className={styles.input}
                placeholder="Enter specialty name"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Status <span className={styles.required}>*</span>
              </label>
              <div className={styles.radioGroup}>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="status"
                    value="Active"
                    checked={formData.status === 'Active'}
                    onChange={handleChange}
                    className={styles.radio}
                  />
                  <span>Active</span>
                </label>
                <label className={styles.radioLabel}>
                  <input
                    type="radio"
                    name="status"
                    value="In Active"
                    checked={formData.status === 'In Active'}
                    onChange={handleChange}
                    className={styles.radio}
                  />
                  <span>In Active</span>
                </label>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>Attachment</label>
              <div className={styles.attachmentContainer}>
                <div className={styles.attachmentInput}>
                  <span className={styles.attachmentIcon}>📎</span>
                  <input
                    type="text"
                    value={formData.attachment ? 'File selected' : ''}
                    readOnly
                    className={styles.attachmentText}
                    placeholder="No file selected"
                  />
                  <label className={styles.selectButton}>
                    Select
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      style={{ display: 'none' }}
                    />
                  </label>
                </div>
                {formData.attachmentPreview && (
                  <div className={styles.previewContainer}>
                    <img src={formData.attachmentPreview} alt="Preview" className={styles.preview} />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className={styles.rightColumn}>
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Speciality Description <span className={styles.required}>*</span>
              </label>
              <textarea
                name="specialtyDescription"
                value={formData.specialtyDescription}
                onChange={handleChange}
                className={styles.textarea}
                placeholder="Enter description"
                rows="10"
                required
              />
            </div>
          </div>
        </div>

        <div className={styles.buttonGroup}>
          <button type="button" onClick={handleClear} className={styles.clearButton}>
            Clear
          </button>
          <button
            type="button"
            onClick={handleSaveAndContinue}
            className={styles.saveButton}
            disabled={!formData.specialtyName || !formData.specialtyDescription}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddIngredientsInit;

