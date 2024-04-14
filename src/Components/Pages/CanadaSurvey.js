import React, { useState } from 'react';
import './PracticeSurveys.css';

function CanadaSurvey() {
  // State variables to manage user answers, current question index, and form submission state
  const [answers, setAnswers] = useState({
    largestCountry: '',
    officialLanguages: '',
    capital: '',
    populatedProvinces: '',
    winterTemperature: '',
    mapleSyrupProduction: '',
    mapleSyrupIncome: '',
    nationalSport: '',
    nationalAnimal: '',
    happinessRank: '',
    primeMinister: ''
  });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [submitted, setSubmitted] = useState(false); // State to track form submission

  // Function to handle input change for each question
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setAnswers(prevAnswers => ({
      ...prevAnswers,
      [name]: value
    }));
  };

  // Function to handle moving to the next question
  const handleNextQuestion = () => {
    setCurrentQuestion(prevQuestion => prevQuestion + 1);
  };

  // Function to handle moving to the previous question
  const handlePreviousQuestion = () => {
    setCurrentQuestion(prevQuestion => prevQuestion - 1);
  };

  // Function to handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();
    // Here you can implement the logic to check answers
    console.log(answers);
    setSubmitted(true); // Set form submission state to true
    // Optionally, you can add logic here to display the correct answers
  };

  // Questions data
  const questions = [
    { 
      id: 'largestCountry', 
      label: 'What position does Canada occupy as the largest country in the world?', 
      correctAnswer: '2nd',
      options: ['1st', '2nd', '3rd', '4th', '5th']
    },
    { 
      id: 'officialLanguages', 
      label: 'What are the official languages of Canada?', 
      correctAnswer: 'English and French',
      options: ['English', 'French', 'Spanish', 'English and French', 'Italian']
    },
    { 
      id: 'capital', 
      label: 'What is the capital of Canada?', 
      correctAnswer: 'Ottawa',
      options: ['Toronto', 'Montreal', 'Ottawa', 'Vancouver', 'Calgary']
    },
    { 
      id: 'populatedProvinces', 
      label: 'What are the three most populated provinces in the country?', 
      correctAnswer: 'Vancouver, Ontario and Quebec',
      options: ['Alberta, Quebec, Ontario', 'Ontario, British Columbia, Quebec', 'Vancouver, Ontario and Quebec', 'Alberta, British Columbia, Quebec', 'Manitoba, Ontario, Quebec']
    },
    { 
      id: 'winterTemperature', 
      label: 'What is the average temperature during the winter season?', 
      correctAnswer: '15 degrees Celsius',
      options: ['10 degrees Celsius', '15 degrees Celsius', '20 degrees Celsius', '5 degrees Celsius', '25 degrees Celsius']
    },
    { 
      id: 'mapleSyrupProduction', 
      label: 'How many percent of the worldwide maple syrup is produced in Canada?', 
      correctAnswer: '85 percent',
      options: ['75 percent', '80 percent', '85 percent', '90 percent', '95 percent']
    },
    { 
      id: 'mapleSyrupIncome', 
      label: 'Is maple syrup an income source for the country?', 
      correctAnswer: 'yes',
      options: ['yes', 'no']
    },
    { 
      id: 'nationalSport', 
      label: 'What is the national sport of Canada?', 
      correctAnswer: 'Hockey',
      options: ['Hockey', 'Baseball', 'Soccer', 'Football', 'Basketball']
    },
    { 
      id: 'nationalAnimal', 
      label: 'What is the national animal of Canada?', 
      correctAnswer: 'Beaver',
      options: ['Beaver', 'Moose', 'Polar Bear', 'Caribou', 'Grizzly Bear']
    },
    { 
      id: 'happinessRank', 
      label: 'What position does Canada occupy as the happiest population in the world?', 
      correctAnswer: '2nd',
      options: ['1st', '2nd', '3rd', '4th', '5th']
    },
    { 
      id: 'primeMinister', 
      label: 'Who is the current prime minister of Canada?', 
      correctAnswer: 'Justin Trudeau',
      options: ['Justin Trudeau', 'Stephen Harper', 'Paul Martin', 'Jean Chrétien', 'Brian Mulroney']
    }
  ];

  return (
    <div className="container">
      {!submitted && (
        <div className="card mt-4">
          <div className="surveycard">
            <h2>Canada Survey</h2>
          </div>
        </div>
      )}
      {!submitted && (
        <div className="card mt-4">
          <div className="surveycard">
            <form onSubmit={handleSubmit}>
              {/* Display current question */}
              <div>
                <div className="surveyform">
                  <label htmlFor={questions[currentQuestion].id}>{questions[currentQuestion].label}</label>
                  <select 
                    className="surveyformcontrol" 
                    id={questions[currentQuestion].id} 
                    name={questions[currentQuestion].id} 
                    value={answers[questions[currentQuestion].id]} 
                    onChange={handleInputChange}
                  >
                    <option value="">Select an option</option>
                    {questions[currentQuestion].options.map((option, index) => (
                      <option key={index} value={option}>{option}</option>
                    ))}
                  </select>
                </div>  
                {/* Hide buttons after form submission */}
                {!submitted && (
                  <div>
                    {/* Next and Previous buttons */}
                    {currentQuestion > 0 && <button type="button" className="surveybuttons" onClick={handlePreviousQuestion}>Previous</button>}
                    {currentQuestion < questions.length - 1 && <button type="button" className="surveybuttons" onClick={handleNextQuestion}>Next</button>}
                    {currentQuestion === questions.length - 1 && <button type="submit" className="surveybuttons">Submit</button>}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Display answers after form submission */}
      {submitted && (
        <div className="card mt-4">
          <div className="surveycard">
            <h3 className="surveyanswers">Answers:</h3>
            {questions.map(question => (
              <div key={question.id}>
                <p><strong>{question.label}</strong></p>
                <p>Your answer: {answers[question.id]}</p>
                <p>Correct answer: {question.correctAnswer}</p>
                {/* Add logic here to compare user's answer with correct answer and style accordingly */}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CanadaSurvey;
