import React, { useState } from 'react';
import reviewData from './data/review.json'; // Adjust path accordingly

const Review = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviewData.length);
  };

  const prevReview = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + reviewData.length) % reviewData.length);
  };

  const currentReview = reviewData[currentIndex];

  return (
    <div className="container review-slider MY-5" id="review">
      <h1>REVIEW</h1>
    <div className="review-container">
      <div className="review-card">
        <button className="nav-button left" onClick={prevReview}>
          ←
        </button>

        <div className="review-content">
          {/* Profile Picture */}
          <div className="profile-img">
            <img src={`/assets/${currentReview.imageSrc}`} alt={currentReview.name} />
          </div>

          {/* Star Rating */}
          <div className="star-rating">
            {[...Array(5)].map((_, index) => (
              <span key={index} style={{ color: index < currentReview.rating ? 'gold' : 'lightgray' }}>
                ★
              </span>
            ))}
            <span className="rating-score">{currentReview.rating}.0</span>
          </div>

          {/* Review Text */}
          <p className="review-text">{currentReview.description}</p>

          {/* Reviewer Name & Role */}
          <h3 className="reviewer-name">{currentReview.name}</h3>
          <p className="reviewer-role">{currentReview.role}</p>
        </div>

        <button className="nav-button right" onClick={nextReview}>
          →
        </button>
      </div>
    </div>
    </div>
  );
};

export default Review;
