import React, { useState } from 'react';
//import { useAuth } from '../../AuthContext'; // Make sure the import path is correct
//import { Link } from 'react-router-dom'; // Import Link for navigation
import './Content.css';
import './Surveys.css';
import FoodCanada from '../Images/FoodCanada.jpg';
import FoodChina from '../Images/FoodChina.jpg'
import FoodPhilippines from '../Images/FoodPhilippines.jpg';
import FoodVenezuela from '../Images/FoodVenezuela.jpg';

function Surveys() {
  // State variables to manage selected filter options
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  // Function to handle filter button click
  const handleFilterClick = () => {
    // Construct the filter URL based on selected options
    const filterUrl = `/surveys/${selectedCountry}/${selectedCategory}/${selectedDifficulty}`;
    
    // Redirect to the filtered surveys page
    window.location.href = filterUrl;
  };

    // Function to handle starting the survey
    const handleStartSurvey = () => {
      // Redirect to the survey page
      window.location.href = '/survey/food/canada/beginner'; // Assuming '/survey/food/canada/beginner' is the URL for the survey
    };

  return (
    <div className='container'>
      <div className='card mt-4'>
        <div className='card-body'>
          <h2>Surveys Page</h2>
          <div className='card mt-4 body'>
            <div className='card-body'>
              {/* Filter section */}
              <div className="filter-section mt-4">
                <h3>Filter Surveys</h3>
                {/* Country filter */}
                <div className="form-group">
                  <label htmlFor="country">Country:</label>
                  <select
                    id="country"
                    className="form-control"
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                  >
                    <option value="">Select Country</option>
                    <option value="Canada">Canada</option>
                    <option value="China">China</option>
                    <option value="Philippines">Philippines</option>
                    <option value="Venezuela">Venezuela</option>
                  </select>
                </div>
                {/* Culture Category filter */}
                <div className="form-group">
                  <label htmlFor="category">Culture Category:</label>
                  <select
                    id="category"
                    className="form-control"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    <option value="">Select Category</option>
                    <option value="Food">Food</option>
                    <option value="Festivals">Festivals</option>
                    <option value="Language">Language</option>
                    <option value="Traditions">Traditions</option>
                    <option value="Touristic places">Touristic places</option>
                  </select>
                </div>
                {/* Difficulty Level filter */}
                <div className="form-group">
                  <label htmlFor="difficulty">Difficulty Level:</label>
                  <select
                    id="difficulty"
                    className="form-control"
                    value={selectedDifficulty}
                    onChange={(e) => setSelectedDifficulty(e.target.value)}
                  >
                    <option value="">Select Difficulty</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="All Levels">All Levels</option>
                  </select>
                </div>
                {/* Filter button */}
                <button className="filter-button" onClick={handleFilterClick}>
                  Filter
                </button>
              </div>

              {/* Canada Survey details */}
              <div className="survey-details mt-4">
                {/* Image of the country */}
                <img src={FoodCanada} alt="Canada" className="country-image" />
                {/* Survey title */}
                <h3 className="survey-title">Food in Canada</h3>
                {/* Filtering information */}
                <p className="filtering-info">Canada, Food, Beginner</p>
                {/* Start button */}
                <button className="start-button" onClick={handleStartSurvey}>
                  Start
                </button>
              </div>

              {/* China Survey details */}
              <div className="survey-details mt-4">
                {/* Image of the country */}
                <img src={FoodChina} alt="China" className="country-image" />
                {/* Survey title */}
                <h3 className="survey-title">Food in China</h3>
                {/* Filtering information */}
                <p className="filtering-info">China, Food, Beginner</p>
                {/* Start button */}
                <button className="start-button" onClick={handleStartSurvey}>
                  Start
                </button>
              </div>

              {/* Philippines Survey details */}
              <div className="survey-details mt-4">
                {/* Image of the country */}
                <img src={FoodPhilippines} alt="Philippines" className="country-image" />
                {/* Survey title */}
                <h3 className="survey-title">Food in Philippines</h3>
                {/* Filtering information */}
                <p className="filtering-info">Philippines, Food, Beginner</p>
                {/* Start button */}
                <button className="start-button" onClick={handleStartSurvey}>
                  Start
                </button>
              </div>

              {/* Venezuela Survey details */}
              <div className="survey-details mt-4">
                {/* Image of the country */}
                <img src={FoodVenezuela} alt="Venezuela" className="country-image" />
                {/* Survey title */}
                <h3 className="survey-title">Food in Venezuela</h3>
                {/* Filtering information */}
                <p className="filtering-info">Venezuela, Food, Beginner</p>
                {/* Start button */}
                <button className="start-button" onClick={handleStartSurvey}>
                  Start
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Surveys;
