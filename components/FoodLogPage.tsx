import React, { useState, useMemo } from 'react';
import { Page } from '../types';
import { ChevronLeftIcon } from './icons';

interface FoodLogPageProps {
  setPage: (page: Page) => void;
}

const allFoods = [
  'Ugali', 'Sukuma Wiki', 'Yogurt', 'Apple', 'Banana', 'Chicken Breast', 'Broccoli', 
  'Rice', 'Beans', 'Spinach', 'Oats', 'Eggs', 'Salmon', 'Almonds', 'Avocado', 'Githeri'
];

const FoodLogPage: React.FC<FoodLogPageProps> = ({ setPage }) => {
  const [activeTab, setActiveTab] = useState<'search' | 'free-text'>('search');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFoods, setSelectedFoods] = useState<string[]>([]);
  const [freeText, setFreeText] = useState('');

  const filteredFoods = useMemo(() => {
    return allFoods.filter(food => 
      food.toLowerCase().includes(searchTerm.toLowerCase()) && !selectedFoods.includes(food)
    );
  }, [searchTerm, selectedFoods]);

  const toggleFoodSelection = (food: string) => {
    setSelectedFoods(prev => 
      prev.includes(food) ? prev.filter(f => f !== food) : [...prev, food]
    );
  };

  const handleSave = () => {
    if (activeTab === 'search') {
      console.log('Selected foods:', selectedFoods);
      alert(`${selectedFoods.length} food items saved!`);
    } else {
      console.log('Free text food entry:', freeText);
      // Here you would call the NLP service
      alert(`Foods from free-text entry saved!`);
    }
    setPage(Page.Dashboard);
  };

  const FoodItem: React.FC<{food: string, isSelected: boolean}> = ({ food, isSelected }) => (
    <div 
      key={food} 
      onClick={() => toggleFoodSelection(food)} 
      className={`cursor-pointer flex justify-between items-center p-3 rounded-lg transition-all duration-200 ease-in-out transform hover:scale-105
        ${isSelected 
          ? 'bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/70 dark:to-purple-900/70 border-l-4 border-indigo-500' 
          : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
        }`
      }
    >
      <span className={isSelected ? 'font-semibold text-indigo-800 dark:text-indigo-200' : ''}>{food}</span>
      {isSelected && (
        <svg className="w-6 h-6 text-indigo-500 animate-fade-in" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
        </svg>
      )}
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 animate-fade-in">
      <button onClick={() => setPage(Page.Dashboard)} className="flex items-center text-sm text-indigo-600 dark:text-indigo-400 font-semibold mb-4 transition-transform hover:-translate-x-1">
        <ChevronLeftIcon className="w-5 h-5 mr-1" />
        Back to Dashboard
      </button>
      <h2 className="text-xl font-bold mb-4">Log Food</h2>

      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-4">
        <button
          onClick={() => setActiveTab('search')}
          className={`flex-1 py-2 text-sm font-medium transition-colors ${
            activeTab === 'search' ? 'border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Search List
        </button>
        <button
          onClick={() => setActiveTab('free-text')}
          className={`flex-1 py-2 text-sm font-medium transition-colors ${
            activeTab === 'free-text' ? 'border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Free Text
        </button>
      </div>

      {activeTab === 'search' && (
        <div>
          <input
            type="text"
            placeholder="Search for food..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 mb-4 focus:ring-2 focus:ring-indigo-500"
          />
          <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
            {selectedFoods.map(food => <FoodItem key={food} food={food} isSelected={true} />)}
            {filteredFoods.map(food => <FoodItem key={food} food={food} isSelected={false} />)}
          </div>
        </div>
      )}

      {activeTab === 'free-text' && (
        <div className="animate-fade-in">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Describe what you ate, e.g., "For lunch I had some ugali with sukuma wiki and a glass of yogurt."</p>
          <textarea
            rows={5}
            value={freeText}
            onChange={e => setFreeText(e.target.value)}
            className="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter your meal description..."
          ></textarea>
        </div>
      )}

      <button
        onClick={handleSave}
        className="mt-6 w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3 px-4 rounded-xl hover:from-indigo-600 hover:to-purple-700 transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={(activeTab === 'search' && selectedFoods.length === 0) || (activeTab === 'free-text' && freeText.trim() === '')}
      >
        Save Log
      </button>
    </div>
  );
};

export default FoodLogPage;