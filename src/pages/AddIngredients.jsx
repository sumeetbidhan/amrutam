import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import Step1General from '../components/Ingredients/MultiStep/Step1General';
import Step2Benefits from '../components/Ingredients/MultiStep/Step2Benefits';
import Step3Properties from '../components/Ingredients/MultiStep/Step3Properties';
import Step4Other from '../components/Ingredients/MultiStep/Step4Other';
import Step5Overview from '../components/Ingredients/MultiStep/Step5Overview';
import { getStoredIngredients, saveIngredients, readJSON } from '../utils/jsonHandler';
import styles from './AddIngredients.module.scss';

const AddIngredients = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    step1: {},
    step2: {},
    step3: {},
    step4: {}
  });

  const totalSteps = 5;

  useEffect(() => {
    // Load saved data from localStorage if exists
    const savedData = localStorage.getItem('ingredient_form_data');
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData));
      } catch (error) {
        console.error('Error loading saved form data:', error);
      }
    }
  }, []);

  const handleStepUpdate = (stepNumber, data) => {
    const updated = {
      ...formData,
      [`step${stepNumber}`]: data
    };
    setFormData(updated);
    localStorage.setItem('ingredient_form_data', JSON.stringify(updated));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSave = async () => {
    try {
      const initData = JSON.parse(localStorage.getItem('ingredient_init_data') || '{}');
      
      // Combine all data into final ingredient object
      const ingredient = {
        id: uuidv4(),
        name: formData.step1.ingredientName || initData.specialtyName || '',
        scientificName: formData.step1.scientificName || '',
        sanskritName: formData.step1.sanskritName || '',
        description: formData.step1.description || initData.specialtyDescription || '',
        status: initData.status || 'Active',
        image: formData.step1.image || initData.attachment || '',
        whyToUse: formData.step2.whyToUse || [],
        benefits: formData.step2.benefits || [],
        properties: {
          rasa: formData.step3.ayurvedicProperties?.rasa || '',
          veerya: formData.step3.ayurvedicProperties?.veerya || '',
          guna: formData.step3.ayurvedicProperties?.guna || '',
          vipaka: formData.step3.ayurvedicProperties?.vipaka || '',
          prakritiImpact: {
            vata: formData.step2.prakritiImpact?.vata || '',
            vataReason: formData.step2.prakritiImpact?.vataReason || '',
            kapha: formData.step2.prakritiImpact?.kapha || '',
            kaphaReason: formData.step2.prakritiImpact?.kaphaReason || '',
            pitta: formData.step2.prakritiImpact?.pitta || '',
            pittaReason: formData.step2.prakritiImpact?.pittaReason || ''
          },
          formulations: formData.step3.formulations || []
        },
        other: {
          therapeuticUses: formData.step4.therapeuticUses || [],
          plantParts: formData.step4.plantParts || [],
          bestCombinedWith: formData.step4.bestCombinedWith || '',
          geographicalLocations: formData.step4.geographicalLocations || ''
        }
      };

      // Get existing ingredients
      let existingIngredients = [];
      try {
        const data = await readJSON('/src/data/ingredients.json');
        existingIngredients = Array.isArray(data) ? data : getStoredIngredients();
      } catch (error) {
        existingIngredients = getStoredIngredients();
      }
      
      if (!Array.isArray(existingIngredients)) {
        existingIngredients = [];
      }

      // Add new ingredient
      const updatedIngredients = [...existingIngredients, ingredient];
      
      // Save to localStorage
      saveIngredients(updatedIngredients);

      // Clear form data
      localStorage.removeItem('ingredient_form_data');
      localStorage.removeItem('ingredient_init_data');

      // Navigate to ingredients list
      navigate('/ingredients');
    } catch (error) {
      console.error('Error saving ingredient:', error);
      alert('Error saving ingredient. Please try again.');
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1General data={formData.step1} onUpdate={(data) => handleStepUpdate(1, data)} onNext={handleNext} />;
      case 2:
        return <Step2Benefits data={formData.step2} onUpdate={(data) => handleStepUpdate(2, data)} />;
      case 3:
        return <Step3Properties data={formData.step3} onUpdate={(data) => handleStepUpdate(3, data)} />;
      case 4:
        return <Step4Other data={formData.step4} onUpdate={(data) => handleStepUpdate(4, data)} />;
      case 5:
        return <Step5Overview allData={formData} />;
      default:
        return null;
    }
  };

  const getStepStatus = (step) => {
    if (step < currentStep) return 'completed';
    if (step === currentStep) return 'active';
    return 'pending';
  };

  return (
    <div className={styles.container}>
      <div className={styles.breadcrumbs}>
        <span>Ingredient</span>
        <span className={styles.separator}>›</span>
        <span>Add Ingredient</span>
      </div>

      <div className={styles.progressBar}>
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => {
          const status = getStepStatus(step);
          const stepLabels = [
            'General information',
            'Benefits',
            'Properties',
            'Other',
            'Overview'
          ];

          return (
            <div key={step} className={`${styles.step} ${styles[status]}`}>
              <div className={styles.stepCircle}>
                {String(step).padStart(2, '0')}
              </div>
              <span className={styles.stepLabel}>{stepLabels[step - 1]}</span>
            </div>
          );
        })}
      </div>

      <div className={styles.formContainer}>
        {renderStep()}
      </div>

      {currentStep !== 1 && (
        <div className={styles.buttonGroup}>
          {currentStep > 1 && (
            <button onClick={handlePrevious} className={styles.previousButton}>
              Previous
            </button>
          )}
          {currentStep < totalSteps ? (
            <button onClick={handleNext} className={styles.nextButton}>
              Next
            </button>
          ) : (
            <button onClick={handleSave} className={styles.saveButton}>
              Submit
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default AddIngredients;

