import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './IngredientCard.module.scss';

const IngredientCard = ({ ingredient }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/ingredients/${ingredient.id}`);
  };

  const truncateDescription = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const imageMap = {
    'Khus Khus': '/khus.png',
    'Rakta Chandan': '/rakhta.png',
    'Swarn Bhashm': '/swarna.png',
    'Giloy': '/giloy.png',
    'Bhringraj': '/bhirang.png'
  };

  const imageSrc = ingredient.image || imageMap[ingredient.name] || null;

  return (
    <div className={styles.card} onClick={handleClick}>
      <div className={styles.radioCell}>
        <input type="radio" name="ingredient" className={styles.radio} />
      </div>
      <div className={styles.cardContent}>
        <div className={styles.imageContainer}>
          {imageSrc && <img src={imageSrc} alt={ingredient.name} className={styles.image} />}
        </div>
        <div className={styles.info}>
          <span className={styles.name}>{ingredient.name}</span>
        </div>
      </div>
      <div className={styles.descriptionCell}>
        <p className={styles.description}>
          {truncateDescription(ingredient.description)}
        </p>
      </div>
      <div className={styles.statusCell}>
        <span className={`${styles.status} ${ingredient.status === 'Active' ? styles.active : styles.inactive}`}>
          {ingredient.status}
        </span>
      </div>
    </div>
  );
};

export default IngredientCard;

