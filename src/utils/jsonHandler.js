// JSON Handler for reading and writing JSON files
// Note: In browser environment, we'll use localStorage as fallback
// For Node.js environment, this would use fs module

export const readJSON = async (path) => {
  try {
    // In browser, fetch from public folder
    // Convert src/data/ to /data/ for public folder
    const publicPath = path.replace('/src/data/', '/data/');
    const response = await fetch(publicPath);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${publicPath}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error reading JSON:', error);
    // Fallback to localStorage if available
    const stored = localStorage.getItem('ingredients_data');
    return stored ? JSON.parse(stored) : [];
  }
};

export const writeJSON = async (path, data) => {
  try {
    // In browser environment, we'll use localStorage as primary storage
    // and also try to update the JSON file via a service worker or API call
    localStorage.setItem('ingredients_data', JSON.stringify(data));
    
    // For development, we can also try to write to a local file
    // This would require a backend API in production
    if (window.writeJSONAPI) {
      await window.writeJSONAPI(path, data);
    }
    
    return true;
  } catch (error) {
    console.error('Error writing JSON:', error);
    // Fallback: still save to localStorage
    localStorage.setItem('ingredients_data', JSON.stringify(data));
    return false;
  }
};

// Helper to get data from localStorage (for client-side only)
export const getStoredIngredients = () => {
  try {
    const stored = localStorage.getItem('ingredients_data');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

// Helper to save data to localStorage
export const saveIngredients = (data) => {
  try {
    localStorage.setItem('ingredients_data', JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

