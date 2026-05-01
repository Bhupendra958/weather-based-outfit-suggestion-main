import React, { useState } from 'react';
import { createOutfit } from '../api/outfitApi';
import './AdminPage.css';

const initialForm = {
  name: '',
  category: 'Casual',
  items: '',
  imageUrl: '',
  season: 'Summer',
  gender: 'Unisex',
};

const PublicSubmission = () => {
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await createOutfit({
        ...formData,
        items: formData.items.split(',').map((item) => item.trim()).filter(Boolean),
        season: [formData.season],
      });

      setMessage('Outfit submitted successfully.');
      setFormData(initialForm);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error(error);
      setMessage('Error submitting outfit.');
    }
  };

  return (
    <div className="admin-container">
      <h2>Submit New Outfit</h2>
      <p style={{ textAlign: 'center', marginBottom: '20px', color: '#666' }}>
        Share a new outfit with the community gallery.
      </p>
      {message ? <p className="msg">{message}</p> : null}

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Outfit Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          name="imageUrl"
          placeholder="Image URL"
          value={formData.imageUrl}
          onChange={handleChange}
          required
        />

        <input
          name="items"
          placeholder="Items (comma separated)"
          value={formData.items}
          onChange={handleChange}
          required
        />

        <div className="row">
          <label>
            Category:
            <select name="category" value={formData.category} onChange={handleChange}>
              <option>Casual</option>
              <option>Formal</option>
              <option>Sport</option>
              <option>Travel</option>
            </select>
          </label>

          <label>
            Season:
            <select name="season" value={formData.season} onChange={handleChange}>
              <option>Summer</option>
              <option>Winter</option>
              <option>Spring</option>
              <option>Fall</option>
            </select>
          </label>

          <label>
            Gender:
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option>Unisex</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </label>
        </div>

        <button type="submit">Submit Outfit</button>
      </form>
    </div>
  );
};

export default PublicSubmission;
