// client/src/pages/Signup.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Signup() {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    try {
      const response = await axios.post('http://localhost:5000/api/signup', formData);
      
      setMessage(response.data.message);
      setIsError(false);
      setFormData({ username: '', email: '', password: '' });
      setTimeout(() => navigate('/login'), 1500); // Redirect after successful signup

    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Signup failed.';
      setMessage(errorMessage);
      setIsError(true);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Tailwind styling for form (simplified)
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-gray-800">Sign Up</h2>
        
        {message && (
          <div className={`p-3 mb-4 rounded text-sm ${isError ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Inputs for username, email, password */}
          {Object.keys(formData).map((key) => (
            <div key={key}>
              <label htmlFor={key} className="block text-sm font-medium text-gray-700 capitalize">{key}</label>
              <input
                type={key === 'password' ? 'password' : 'text'}
                id={key}
                name={key}
                value={formData[key]}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          ))}
          
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Create Account
          </button>
        </form>
        
        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account? 
          <Link to="/login" className="text-blue-600 hover:text-blue-800 font-medium ml-1">Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;