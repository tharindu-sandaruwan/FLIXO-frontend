const API_BASE_URL = 'http://localhost:8080'; // Update this to match your backend URL

export const movieAPI = {
  // Get all movies
  getAllMovies: async () => {
    const response = await fetch(`${API_BASE_URL}/movies`);
    if (!response.ok) {
      throw new Error('Failed to fetch movies');
    }
    return response.json();
  },

  // Create a new movie
  createMovie: async (movieData) => {
    const formData = new FormData();
    formData.append('name', movieData.name);
    formData.append('year', movieData.year);
    formData.append('country', movieData.country);
    formData.append('language', movieData.language);
    if (movieData.imageURL) {
      formData.append('imageURL', movieData.imageURL);
    }

    const response = await fetch(`${API_BASE_URL}/movies`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to create movie');
    }
    return response.text();
  },

  // Update a movie (assuming backend has PUT endpoint)
  updateMovie: async (id, movieData) => {
    const formData = new FormData();
    formData.append('name', movieData.name);
    formData.append('year', movieData.year);
    formData.append('country', movieData.country);
    formData.append('language', movieData.language);
    if (movieData.imageURL) {
      formData.append('imageURL', movieData.imageURL);
    }

    const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
      method: 'PUT',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to update movie');
    }
    return response.json();
  },

  // Delete a movie (assuming backend has DELETE endpoint)
  deleteMovie: async (id) => {
    const response = await fetch(`${API_BASE_URL}/movies/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete movie');
    }
    return response.text();
  },
};

