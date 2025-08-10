
import React, { useEffect } from 'react';
import { useGallery } from '../context/GalleryContext';
import axios from 'axios';
import './Gallery.css'; 

const Gallery = ({ category }) => {
  const { state, dispatch } = useGallery();

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(
          `https://www.flickr.com/services/rest/?method=flickr.photos.search&api_key=7f9b57a5c31f098cdf1ebca9dc238dbc&tags=${category}&format=json&nojsoncallback=1&per_page=12`
        );

      
        const images = response.data.photos.photo.map((photo) => ({
          ...photo,
          src: `https://farm${photo.farm}.staticflickr.com/${photo.server}/${photo.id}_${photo.secret}.jpg`,
        }));

        dispatch({ type: 'SET_IMAGES', payload: images });
      } catch (error) {
        console.error('Error fetching images', error);
      }
    };

    fetchImages();
  }, [category, dispatch]);

  return (
    <div className="gallery-box">
      <h2 className="gallery-title">
        {category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Gallery'}
      </h2>

      <div className="gallery-grid">
        {state.images.length === 0 ? (
          <p>No images found for "{category}". Try another search.</p>
        ) : (
          state.images.map((photo) => (
            <div key={photo.id} className="gallery-item">
              <img src={photo.src} alt={photo.title || ' Image'} />
              <p className="img-title">{photo.title || 'Untitled'}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Gallery;
