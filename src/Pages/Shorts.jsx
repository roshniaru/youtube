import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Shorts.css';
import { FaEye } from "react-icons/fa6";

function Shorts() {
  const navigate = useNavigate();
  const [likedShorts, setLikedShorts] = useState([]);

  const shorts = [
    { 
      id: 1, 
      title: 'Cute Puppy Playing 🐕', 
      views: '1.2M',
      embedUrl: 'https://www.youtube.com/embed/xQknAlRnaM4'
    },
    { 
      id: 2, 
      title: 'Funny Cat Moment 🐱', 
      views: '950K',
      embedUrl: 'https://www.youtube.com/embed/0VJWV9W_TiA'
    },
    { 
      id: 3, 
      title: 'Beautiful Nature View 🌿', 
      views: '1.8M',
      embedUrl: 'https://www.youtube.com/embed/G9NRzrx7m4U'
    },
    { 
      id: 4, 
      title: 'Relaxing Waterfall 🌊', 
      views: '2.3M',
      embedUrl: 'https://www.youtube.com/embed/GEvqFuDL6lE'
    },
    { 
      id: 5, 
      title: 'Funny Animal Compilation 🐾', 
      views: '3.1M',
      embedUrl: 'https://www.youtube.com/embed/3sgeCitec3k'
    },
    { 
      id: 6, 
      title: 'Peaceful Forest Walk 🌳', 
      views: '1.5M',
      embedUrl: 'https://www.youtube.com/embed/27iXVWdsk48'
    }
    
  ];
  

  const handleBack = () => navigate('/home');

  const handleLike = (shortId) => {
    if (likedShorts.includes(shortId)) {
      setLikedShorts(likedShorts.filter(id => id !== shortId));
    } else {
      setLikedShorts([...likedShorts, shortId]);
    }
  };

  return (
    <div className="shorts-container">
      <div className="shorts-header">
        <button onClick={handleBack} className="back-btn">
          ← Back to Home
        </button>
        <h1> Shorts</h1>
        <div className="shorts-count">{shorts.length} shorts</div>
      </div>

      <div className="shorts-feed">
        {shorts.map(short => (
          <div key={short.id} className="short-item">
            <div className="short-video">
              <iframe
                width="100%"
                height="100%"
                src={short.embedUrl}
                title={`Nature Short - ${short.title}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
            
            <div className="short-info">
              <div className="short-details">
                <h3>{short.title}</h3>
                <p><FaEye /> {short.views} views</p>
              </div>
              
              <div className="short-actions">
                <button 
                  className={`like-btn ${likedShorts.includes(short.id) ? 'liked' : ''}`}
                  onClick={() => handleLike(short.id)}
                  title="Like"
                >
                  {likedShorts.includes(short.id) ? '❤️' : '🤍'}
                  <span>{likedShorts.includes(short.id) ? 'Liked' : 'Like'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shorts;