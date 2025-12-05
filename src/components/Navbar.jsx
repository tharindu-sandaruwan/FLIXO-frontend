const Navbar = ({ activeTab, onTabChange, onAddContent, searchQuery, onSearchChange }) => {
    const getTabClasses = (tab) => {
      const base = 'navbar-tab';
      return activeTab === tab
        ? `${base} navbar-tab-active`
        : `${base} navbar-tab-inactive`;
    };
  
    return (
      <nav className="navbar">
        <div className="navbar-container">
          <div className="flex items-center space-x-14">
            <h1 className="navbar-logo">
              FLIX<span className="navbar-logo-accent">O</span>
            </h1>
  
            {/* Tabs with spacing */}
            <div className="navbar-tabs flex space-x-6">
              <button onClick={() => onTabChange('all')} className={getTabClasses('all')}>
                <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h18M3 12h18M3 16h18" />
                </svg>
                <span>All Movies</span>
              </button>
  
              <button onClick={() => onTabChange('movies')} className={getTabClasses('movies')}>
                <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span>Movies</span>
              </button>
  
              <button onClick={() => onTabChange('tv')} className={getTabClasses('tv')}>
                <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>TV Series</span>
              </button>
            </div>
          </div>
  
          <div className="navbar-actions">
            <div className="relative">
              <input
                type="text"
                placeholder="Search titles..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="input-search w-64"
              />
              <svg
                className="absolute left-3 top-2.5 icon text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
  
            <button onClick={onAddContent} className="btn btn-primary flex items-center space-x-2">
              <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>+ Add Content</span>
            </button>
          </div>
        </div>
      </nav>
    );
  };
  
  export default Navbar;
  