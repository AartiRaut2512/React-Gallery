import React, { useState } from 'react';
import { useGallery } from '../context/GalleryContext';
import axios from 'axios';
import './Search.css';



const Search = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const { state, dispatch } = useGallery();

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const response = await axios.get(
        `https://www.flickr.com/services/rest/?method=flickr.photos.search&api_key=7f9b57a5c31f098cdf1ebca9dc238dbc&text=${query}&format=json&nojsoncallback=1&per_page=12`
      );

      const images = response.data.photos.photo.map((photo) => ({
        id: photo.id,
        title: photo.title,
        src: `https://live.staticflickr.com/${photo.server}/${photo.id}_${photo.secret}_w.jpg`,
      }));

      dispatch({ type: 'SET_IMAGES', payload: images });
    } catch (error) {
      console.error('Error searching images', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-box">
      <h2>🔍 Search Images</h2>
      <div className="search-controls">
        <input
          type="text"
          placeholder="Enter search keyword"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch} disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      <div className="gallery-grid">
        {state.images.length > 0 ? (
          state.images.map((photo) => (
            <img
              key={photo.id}
              src={photo.src}
              alt={photo.title || 'Flickr Image'}
              className="gallery-img"
            />
          ))
        ) : (
         <p className='para'>
  No images found. Try searching something.
</p>

        )}
      </div>
    </div>
  );
};

export default Search;
