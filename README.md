# Flixo - Movie Management App

A modern React application for managing movies and TV series, built with Vite and Tailwind CSS.

## Features

- ✅ Add new movies with poster images
- ✅ View all movies in a responsive grid layout
- ✅ Edit movie details
- ✅ Delete movies
- ✅ Search movies by name, country, or language
- ✅ Filter by content type (All Movies, Movies, TV Series)
- ✅ Dark theme with yellow accent colors
- ✅ Responsive design

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:8080` (or update the API URL in `src/services/api.js`)

## Installation

1. Navigate to the project directory:
```bash
cd my-app
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in the terminal).

## Backend Requirements

The frontend expects the following backend endpoints:

### Required Endpoints

1. **GET `/movies`** - Fetch all movies
   - Returns: Array of movie objects with `name`, `year`, `country`, `language`, `imageURL`
   - **Important**: The response should include `id` field for each movie to enable edit/delete functionality

2. **POST `/movies`** - Create a new movie
   - Accepts: FormData with fields: `name`, `year`, `country`, `language`, `imageURL` (file)
   - Returns: Success message

### Optional Endpoints (for full functionality)

3. **PUT `/movies/{id}`** - Update a movie
   - Accepts: FormData with same fields as POST
   - Returns: Updated movie object

4. **DELETE `/movies/{id}`** - Delete a movie
   - Returns: Success message

## Backend Response Format

The backend should return movies in this format:

```json
[
  {
    "id": 1,
    "name": "Movie Name",
    "year": 2024,
    "country": "USA",
    "language": "English",
    "imageURL": "https://example.com/poster.jpg"
  }
]
```

**Note**: If your backend doesn't return `id` in the response, you'll need to update your `MovieResponseDTO` to include it. The frontend will work with temporary IDs, but edit/delete operations may not work correctly without proper IDs.

## Configuration

### API Base URL

Update the API base URL in `src/services/api.js` if your backend runs on a different port:

```javascript
const API_BASE_URL = 'http://localhost:8080'; // Change this to your backend URL
```

## Project Structure

```
my-app/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar component
│   │   ├── MovieCard.jsx        # Movie card display component
│   │   └── MovieModal.jsx       # Add/Edit movie modal
│   ├── services/
│   │   └── api.js               # API service functions
│   ├── App.jsx                  # Main application component
│   ├── main.jsx                 # Application entry point
│   └── index.css                # Global styles
├── tailwind.config.js           # Tailwind CSS configuration
└── package.json                 # Project dependencies
```

## Styling

The app uses Tailwind CSS with a custom yellow theme. The color scheme can be customized in `tailwind.config.js`.

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Troubleshooting

### Movies not loading
- Ensure your backend is running on the correct port
- Check browser console for CORS errors
- Verify the API endpoint URL in `src/services/api.js`

### Edit/Delete not working
- Ensure your backend returns `id` field in the movie response
- Verify that PUT and DELETE endpoints are implemented in your backend
- Check browser console for error messages

### Images not displaying
- Ensure image URLs are accessible
- Check if Cloudinary or your image hosting service is properly configured
- Verify CORS settings for image hosting

## License

This project is open source and available for personal use.
