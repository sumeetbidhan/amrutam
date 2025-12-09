import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import Topbar from './components/Topbar/Topbar';
import UnderConstruction from './components/UnderConstruction/UnderConstruction';
import Dashboard from './pages/Dashboard';
import Ingredients from './pages/Ingredients';
import AddIngredientsInit from './components/Ingredients/AddIngredientsInit/AddIngredientsInit';
import AddIngredients from './pages/AddIngredients';
import IngredientDetails from './pages/IngredientDetails';
import './App.scss';

function App() {
  return (
    <Router>
      <div className="app">
        <Sidebar />
        <Topbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/ingredients" element={<Ingredients />} />
            <Route path="/ingredients/add" element={<AddIngredientsInit />} />
            <Route path="/ingredients/add/steps" element={<AddIngredients />} />
            <Route path="/ingredients/:id" element={<IngredientDetails />} />
            <Route path="/doctors" element={<UnderConstruction />} />
            <Route path="/patients" element={<UnderConstruction />} />
            <Route path="/appointments" element={<UnderConstruction />} />
            <Route path="/specialties" element={<UnderConstruction />} />
            <Route path="/coupons" element={<UnderConstruction />} />
            <Route path="/concerns" element={<UnderConstruction />} />
            <Route path="/referral" element={<UnderConstruction />} />
            <Route path="/customization" element={<UnderConstruction />} />
            <Route path="/wallet" element={<UnderConstruction />} />
            <Route path="/refund" element={<UnderConstruction />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

