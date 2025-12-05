import { useState, useEffect } from 'react';

const MovieModal = ({ isOpen, onClose, onSave, movie = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    year: new Date().getFullYear(),
    country: '',
    language: '',
    imageURL: null,
  });

  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    if (movie) {
      setFormData({
        name: movie.name || '',
        year: movie.year || new Date().getFullYear(),
        country: movie.country || '',
        language: movie.language || '',
        imageURL: null,
      });
      setImagePreview(movie.imageURL || null);
    } else {
      setFormData({
        name: '',
        year: new Date().getFullYear(),
        country: '',
        language: '',
        imageURL: null,
      });
      setImagePreview(null);
    }
  }, [movie, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'year' ? parseInt(value) || 0 : value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        imageURL: file,
      }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="p-6">
          <div className="modal-header">
            <h2 className="modal-title">
              {movie ? 'Edit Movie' : 'Add New Movie'}
            </h2>
            <button onClick={onClose} className="modal-close">
              <svg className="icon-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="modal-form">
            <div className="modal-form-group">
              <label className="modal-label">Movie Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input"
                placeholder="Enter movie name"
              />
            </div>

            <div className="modal-form-grid">
              <div className="modal-form-group">
                <label className="modal-label">Year</label>
                <input
                  type="number"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                  min="1900"
                  max={new Date().getFullYear() + 1}
                  className="input"
                />
              </div>

              <div className="modal-form-group">
                <label className="modal-label">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  className="input"
                  placeholder="Enter country"
                />
              </div>
            </div>

            <div className="modal-form-group">
              <label className="modal-label">Language</label>
              <input
                type="text"
                name="language"
                value={formData.language}
                onChange={handleChange}
                required
                className="input"
                placeholder="Enter language"
              />
            </div>

            <div className="modal-form-group">
              <label className="modal-label">Movie Poster</label>
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="file-input"
                  />
                </div>
                {imagePreview && (
                  <div className="image-preview">
                    <img src={imagePreview} alt="Preview" />
                  </div>
                )}
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" onClick={onClose} className="btn btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {movie ? 'Update Movie' : 'Add Movie'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;

