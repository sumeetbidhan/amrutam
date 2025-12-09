import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStoredIngredients, readJSON } from '../utils/jsonHandler';
import styles from './IngredientDetails.module.scss';

const IngredientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ingredient, setIngredient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadIngredient();
  }, [id]);

  const loadIngredient = async () => {
    try {
      let ingredients = [];
      try {
        const data = await readJSON('/src/data/ingredients.json');
        ingredients = Array.isArray(data) ? data : getStoredIngredients();
      } catch (error) {
        ingredients = getStoredIngredients();
      }

      if (!Array.isArray(ingredients)) {
        ingredients = [];
      }

      const found = ingredients.find(ing => ing.id === id);
      setIngredient(found || null);
    } catch (error) {
      console.error('Error loading ingredient:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIngredientImage = () => {
    if (ingredient?.image) return ingredient.image;
    const name = (ingredient?.name || '').toLowerCase();
    const map = {
      khus: '/khus.png',
      rakhta: '/rakhta.png',
      giloy: '/giloy.png',
      'swarn bhashm': '/swarn.png',
      bhringraj: '/bhringraj.png'
    };
    return map[name] || '/image01.png';
  };

  if (loading) {
    return <div className={styles.container}>Loading...</div>;
  }

  if (!ingredient) {
    return (
      <div className={styles.container}>
        <p>Ingredient not found</p>
        <button onClick={() => navigate('/ingredients')}>Back to List</button>
      </div>
    );
  }

  const Section = ({ title, children, hasCheckmark = false, hasMenu = false }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const isActive = ingredient?.status?.toLowerCase() === 'active';

    return (
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>
            {title}
            {hasCheckmark && <span className={styles.checkmark}>✓</span>}
          </h3>
          {hasMenu && (
            <div className={styles.sectionMenu} onClick={() => setMenuOpen((v) => !v)}>
              <span className={styles.menuIcon}>⋮</span>
              {menuOpen && (
                <div className={styles.menuDropdown}>
                  <button type="button" className={styles.menuItem}>Edit</button>
                  <button type="button" className={styles.menuItem} data-variant={isActive ? 'inactive' : 'active'}>
                    {isActive ? 'Inactive' : 'Active'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        <div className={styles.sectionContent}>{children}</div>
      </div>
    );
  };

  return (
    <div className={styles.container}>
      <div className={styles.breadcrumbs}>
        <span>Ingredient</span>
        <span className={styles.separator}>›</span>
        <span>Ingredient Details</span>
      </div>

      <Section title="General Information" hasCheckmark hasMenu>
        <div className={styles.heroImageContainer}>
          <img src={getIngredientImage()} alt={ingredient.name} className={styles.heroImage} />
        </div>
        <h2 className={styles.ingredientName}>
          {ingredient.name}
          {ingredient.scientificName && ` - ${ingredient.scientificName}`}
          {ingredient.sanskritName && ` (Sanskrit - ${ingredient.sanskritName})`}
        </h2>
        <p className={styles.description}>{ingredient.description}</p>
      </Section>

      {ingredient.whyToUse && ingredient.whyToUse.length > 0 && (
        <Section title={`Why ${ingredient.name.split(' ')[0]}?`} hasCheckmark hasMenu>
          <ul className={styles.list}>
            {ingredient.whyToUse.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </Section>
      )}

      {ingredient.properties?.prakritiImpact && (
        <Section title="Prakriti Impact" hasCheckmark hasMenu>
          <ul className={styles.list}>
            <li>
              Vata - {ingredient.properties.prakritiImpact.vata} -{' '}
              {ingredient.properties.prakritiImpact.vataReason || 'none'}
            </li>
            <li>
              Kapha - {ingredient.properties.prakritiImpact.kapha} -{' '}
              {ingredient.properties.prakritiImpact.kaphaReason || 'none'}
            </li>
            <li>
              Pitta - {ingredient.properties.prakritiImpact.pitta} -{' '}
              {ingredient.properties.prakritiImpact.pittaReason || 'none'}
            </li>
          </ul>
        </Section>
      )}

      {ingredient.benefits && ingredient.benefits.length > 0 && (
        <Section title="Benefits" hasCheckmark hasMenu>
          <ul className={styles.benefitsList}>
            {ingredient.benefits.map((benefit, index) => (
              <li key={index} className={styles.benefitItem}>
                <span className={styles.benefitIcon}>{benefit.emoji || '•'}</span>
                <span>{benefit.text}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {ingredient.properties && (
        <Section title="Ayurvedic Properties" hasCheckmark hasMenu>
          <ul className={styles.list}>
            {ingredient.properties.rasa && <li>Rasa - {ingredient.properties.rasa}</li>}
            {ingredient.properties.veerya && <li>Veerya - {ingredient.properties.veerya}</li>}
            {ingredient.properties.guna && <li>Guna - {ingredient.properties.guna}</li>}
            {ingredient.properties.vipaka && <li>Vipaka - {ingredient.properties.vipaka}</li>}
          </ul>
        </Section>
      )}

      {ingredient.properties?.formulations && ingredient.properties.formulations.length > 0 && (
        <Section title="Important formulations" hasCheckmark hasMenu>
          <ul className={styles.formulationsList}>
            {ingredient.properties.formulations.map((formulation, index) => (
              <li key={index} className={styles.formulationItem}>
                <span className={styles.formulationIcon}>📄</span>
                <span>{formulation}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {ingredient.other?.therapeuticUses && ingredient.other.therapeuticUses.length > 0 && (
        <Section title="Therapeutic uses" hasCheckmark hasMenu>
          <ul className={styles.list}>
            {ingredient.other.therapeuticUses.map((use, index) => (
              <li key={index}>{use}</li>
            ))}
          </ul>
        </Section>
      )}

      {ingredient.other?.plantParts && ingredient.other.plantParts.length > 0 && (
        <Section title="Plant parts and its purpose" hasCheckmark hasMenu>
          <ul className={styles.list}>
            {ingredient.other.plantParts.map((part, index) => (
              <li key={index}>
                <strong>{part.part}</strong> - {part.description}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {ingredient.other?.bestCombinedWith && (
        <Section title="Best combined with" hasCheckmark hasMenu>
          <p className={styles.text}>{ingredient.other.bestCombinedWith}</p>
        </Section>
      )}

      {ingredient.other?.geographicalLocations && (
        <Section title="Geographical locations" hasCheckmark hasMenu>
          <p className={styles.text}>{ingredient.other.geographicalLocations}</p>
        </Section>
      )}
    </div>
  );
};

export default IngredientDetails;

