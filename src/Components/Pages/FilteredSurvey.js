import React from 'react';
import { useParams } from 'react-router-dom'; // Import useParams to access URL parameters

function FilteredSurvey() {
  // Access URL parameters
  const { country, category, difficulty } = useParams();

  return (
    <div className="container">
      <div className="card mt-4">
        <div className="card-body">
          <h2>Filtered Surveys</h2>
          {/* Display selected filtering options in the header */}
          <h3>Selected Options:</h3>
          <p>Country: {country}</p>
          <p>Category: {category}</p>
          <p>Difficulty Level: {difficulty}</p>
          {/* Add content related to filtered surveys below */}
        </div>
      </div>
    </div>
  );
}

export default FilteredSurvey;
