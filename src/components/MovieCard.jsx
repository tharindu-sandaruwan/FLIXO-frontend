const MovieCard = ({ movie, onEdit, onDelete }) => {
  return (
    <div className="card group">
      <div className="relative">
        {movie.imageURL ? (
          <img
            src={movie.imageURL}
            alt={movie.name}
            className="card-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x400/1f2937/9ca3af?text=No+Image';
            }}
          />
        ) : (
          <div className="card-placeholder">
            <svg className="icon-xl text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        
        <div className="action-overlay">
          <button
            onClick={() => onEdit(movie)}
            className="btn-icon btn-primary"
            title="Edit"
          >
            <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(movie)}
            className="btn-icon btn-danger"
            title="Delete"
          >
            <svg className="icon-sm" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <div className="card-content">
        <h3 className="card-title">{movie.name}</h3>
        <div className="space-y-1">
          <p className="card-detail">
            <span className="card-detail-label">Year:</span>
            <span className="card-detail-value">{movie.year}</span>
          </p>
          <p className="card-detail">
            <span className="card-detail-label">Country:</span>
            <span className="card-detail-value">{movie.country}</span>
          </p>
          <p className="card-detail">
            <span className="card-detail-label">Language:</span>
            <span className="card-detail-value">{movie.language}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;

