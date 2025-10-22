



import React, { useEffect, useState } from 'react';
import axios from 'axios';

function BackendExample(){
const [items, setItems] = useState([]);
const [formData, setFormData] = useState({
  name: '',
  email: ''
});

// Fetch data on component mount
useEffect(() => {
  axios.get('http://localhost:8080/api/get')
    .then(response => {
      setItems(response.data);
    })
    .catch(error => {
      console.error("Error fetching data", error);
    });
}, []);

// Handle form input change
const handleChange = e => {
  const { name, value } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: value
  }));
};

// Handle form submit
const handleSubmit = e => {
  e.preventDefault();
  axios.post('http://localhost:8080/api/insert', formData)
    .then(response => {
      alert("Form submitted!");
      setFormData({ name: '', email: '' });
    })
    .catch(error => {
      console.error("Error submitting form", error);
    });
};

return (
  <div style={{ padding: '20px' }}>
    <h2>Fetched Data</h2>
    <ul>
      {items.map((item, idx) => <li key={idx}>{item}</li>)}
    </ul>

    <h2>Submit Form</h2>
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name: </label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div style={{ marginTop: '10px' }}>
        <label>Email: </label>
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <button style={{ marginTop: '10px' }} type="submit">Submit</button>
    </form>
  </div>
);
}




export default BackendExample;