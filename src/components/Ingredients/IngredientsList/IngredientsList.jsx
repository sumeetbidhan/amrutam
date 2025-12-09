import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import IngredientCard from '../IngredientCard/IngredientCard';
import { getStoredIngredients, readJSON } from '../../../utils/jsonHandler';
import styles from './IngredientsList.module.scss';

const IngredientsList = () => {
  const navigate = useNavigate();
  const [ingredients, setIngredients] = useState([]);
  const [filteredIngredients, setFilteredIngredients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    loadIngredients();
  }, []);

  useEffect(() => {
    filterIngredients();
  }, [searchQuery, ingredients]);

  const loadIngredients = async () => {
    try {
      // Try to load from JSON file first
      const data = await readJSON('/src/data/ingredients.json');
      if (data && Array.isArray(data) && data.length > 0) {
        setIngredients(data);
        // Also save to localStorage for persistence
        localStorage.setItem('ingredients_data', JSON.stringify(data));
      } else {
        // Fallback to localStorage
        const stored = getStoredIngredients();
        if (stored && stored.length > 0) {
          setIngredients(stored);
        } else {
          setIngredients([]);
        }
      }
    } catch (error) {
      console.error('Error loading ingredients:', error);
      const stored = getStoredIngredients();
      if (stored && stored.length > 0) {
        setIngredients(stored);
      } else {
        setIngredients([]);
      }
    }
  };

  const filterIngredients = () => {
    if (!searchQuery.trim()) {
      setFilteredIngredients(ingredients);
      setCurrentPage(1);
      return;
    }

    const filtered = ingredients.filter(ingredient =>
      ingredient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ingredient.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredIngredients(filtered);
    setCurrentPage(1);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Ingredients List', 14, 20);

    let y = 30;
    filteredIngredients.forEach((ingredient, index) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }

      doc.setFontSize(12);
      doc.setFont(undefined, 'bold');
      doc.text(`${index + 1}. ${ingredient.name}`, 14, y);
      y += 7;

      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      const description = doc.splitTextToSize(ingredient.description || 'No description', 180);
      doc.text(description, 14, y);
      y += description.length * 5 + 3;

      doc.setFontSize(9);
      doc.text(`Status: ${ingredient.status}`, 14, y);
      y += 8;
    });

    doc.save('ingredients-list.pdf');
  };

  const handleSort = () => {
    const sorted = [...filteredIngredients].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    setFilteredIngredients(sorted);
  };

  const totalPages = Math.ceil(filteredIngredients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentIngredients = filteredIngredients.slice(startIndex, endIndex);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Ingredients</h1>
      
      <div className={styles.listContainer}>
        <div className={styles.listHeader}>
          <div className={styles.leftSection}>
            <div className={styles.listTitle}>Ingredients List</div>
            <div className={styles.searchContainer}>
              <img src="/searchBar.png" alt="Search" className={styles.searchIcon} onError={(e) => { e.target.style.display = 'none'; }} />
              <input
                type="text"
                placeholder="Search here"
                value={searchQuery}
                onChange={handleSearch}
                className={styles.searchInput}
              />
            </div>
            <button className={styles.addButton} onClick={() => navigate('/ingredients/add')}>
              <img src="/plus.png" alt="Add" className={styles.plusIcon} onError={(e) => { e.target.style.display = 'none'; }} />
            </button>
          </div>
          <div className={styles.actions}>
            <button className={styles.iconButton} onClick={handleDownloadPDF} title="Download PDF">
              <img src="/download.png" alt="Download" onError={(e) => { e.target.style.display = 'none'; }} />
            </button>
            <button className={styles.iconButton} onClick={handleSort} title="Sort">
              <img src="/sort.png" alt="Sort" onError={(e) => { e.target.style.display = 'none'; }} />
            </button>
          </div>
        </div>
        
        <div className={styles.tableHeader}>
          <div className={styles.headerCell}>
            {/* <input type="radio" disabled className={styles.radio} /> */}
          </div>
          <div className={styles.headerCell}>Ingredients</div>
          <div className={styles.headerCell}>Description</div>
          <div className={styles.headerCell}>Status</div>
        </div>

        <div className={styles.ingredientsList}>
          {currentIngredients.length > 0 ? (
            currentIngredients.map((ingredient) => (
              <IngredientCard key={ingredient.id} ingredient={ingredient} />
            ))
          ) : (
            <div className={styles.emptyState}>
              <p>No ingredients found</p>
            </div>
          )}
        </div>

        <div className={styles.pagination}>
          <button
            className={styles.arrowButton}
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`${styles.pageButton} ${currentPage === page ? styles.active : ''}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            className={styles.arrowButton}
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default IngredientsList;

