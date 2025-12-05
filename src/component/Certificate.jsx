import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import certificate from './data/certificate.json'; // Adjust the path to your JSON file

const Certificate = () => {
  // Slider settings
  const settings = {
    dots: true, // Show dot indicators
    infinite: true, // Infinite looping
    speed: 500, // Transition speed
    slidesToShow: 3, // Number of slides to show at once
    slidesToScroll: 1, // Number of slides to scroll
    autoplay: true, // Auto-play the slider
    autoplaySpeed: 3000, // Auto-play speed in milliseconds
    responsive: [
      {
        breakpoint: 1024, // Adjust settings for screens smaller than 1024px
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768, // Adjust settings for screens smaller than 768px
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="container certificate-slider MY-5" id="certificate">
      <h1>CERTIFICATE AND ACHIEVEMENT</h1>
      <Slider {...settings}>
        {certificate.map((data) => (
          <div key={data.id} className="slide-item my-5">
            <div
              className="card bg-dark text-light"
              data-aos="flip-left"
              data-aos-duration="1000"
              style={{
                width: '18rem',
                border: '1px solid rgb(117, 22, 97)',
                borderRadius: '10px',
                boxShadow: '5px 5px 10px 10px rgba(187, 26, 107, 0.5)',
                margin: '10px',
              }}
            >
              <div className="img d-flex justify-content-center align-content-center p-3">
                <img
                  src={`/assets/${data.imageSrc}`}
                  className="card-img-top"
                  alt={data.title}
                  style={{
                    width: '250px',
                    height: '200px',
                    border: '2px solid rgb(117, 22, 97)',
                    borderRadius: '10px',
                  }}
                />
              </div>
              <div className="card-body text-center">
                <h5 className="card-title">{data.title}</h5>
                <p className="card-text">{data.description}</p>
                <a
                  href={`/assets/${data.certificate}`}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Certificate
                </a>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Certificate;