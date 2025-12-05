import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MovieCard from './components/MovieCard';
import MovieModal from './components/MovieModal';
import { movieAPI } from './services/api';

function App() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch movies from API
  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await movieAPI.getAllMovies();
      // Add index as temporary ID if backend doesn't provide ID
      const moviesWithIds = data.map((movie, index) => ({
        ...movie,
        id: movie.id || `temp-${index}`,
        _index: index, // Store original index for fallback
      }));
      setMovies(moviesWithIds);
      setFilteredMovies(moviesWithIds);
    } catch (err) {
      setError('Failed to load movies. Please check if the backend is running.');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // Filter movies based on active tab and search query
  useEffect(() => {
    let filtered = movies;

    // Filter by tab (for now, all tabs show all movies since backend doesn't distinguish)
    // You can add type field to backend later to filter movies vs TV series
    if (activeTab === 'movies') {
      filtered = movies; // Show all for now
    } else if (activeTab === 'tv') {
      filtered = movies; // Show all for now
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter((movie) =>
        movie.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.language.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredMovies(filtered);
  }, [movies, activeTab, searchQuery]);

  const handleAddContent = () => {
    setEditingMovie(null);
    setIsModalOpen(true);
  };

  const handleEdit = (movie) => {
    setEditingMovie(movie);
    setIsModalOpen(true);
  };

  const handleDelete = async (movie) => {
    if (window.confirm(`Are you sure you want to delete "${movie.name}"?`)) {
      try {
        // Extract numeric ID if available, otherwise use index
        const movieId = movie.id && typeof movie.id === 'number' 
          ? movie.id 
          : movie._index !== undefined 
            ? movie._index 
            : movies.indexOf(movie);
        await movieAPI.deleteMovie(movieId);
        await fetchMovies();
      } catch (err) {
        alert('Failed to delete movie. Please check if the backend supports DELETE endpoint and returns movie IDs.');
        console.error('Error deleting movie:', err);
      }
    }
  };

  const handleSave = async (formData) => {
    try {
      if (editingMovie) {
        // Update existing movie
        // Extract numeric ID if available, otherwise use index
        const movieId = editingMovie.id && typeof editingMovie.id === 'number'
          ? editingMovie.id
          : editingMovie._index !== undefined
            ? editingMovie._index
            : movies.indexOf(editingMovie);
        await movieAPI.updateMovie(movieId, formData);
      } else {
        // Create new movie
        await movieAPI.createMovie(formData);
      }
      setIsModalOpen(false);
      setEditingMovie(null);
      await fetchMovies();
    } catch (err) {
      alert(`Failed to ${editingMovie ? 'update' : 'create'} movie. Please check the backend connection and ensure PUT endpoint exists for updates.`);
      console.error('Error saving movie:', err);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingMovie(null);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddContent={handleAddContent}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="container mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold text-white mb-6">
          {activeTab === 'all' ? 'All Content' : activeTab === 'movies' ? 'Movies' : 'TV Series'}
        </h2>

        {loading ? (
          <div className="loading-state">
            <div className="loading-text">Loading movies...</div>
          </div>
        ) : error ? (
          <div className="error-state">{error}</div>
        ) : filteredMovies.length === 0 ? (
          <div className="empty-state">
            <p className="empty-state-text">
              {searchQuery
                ? 'No movies found matching your search.'
                : 'No content found. Add some movies or TV series to get started!'}
            </p>
          </div>
        ) : (
          <div className="movie-grid">
            {filteredMovies.map((movie, index) => (
              <MovieCard
                key={movie.id || `movie-${index}`}
                movie={movie}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      <MovieModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        movie={editingMovie}
      />
    </div>
  );
}

export default App;
