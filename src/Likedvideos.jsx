import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LikedVideos.css';
import { FaHeart } from "react-icons/fa";
import { HiOutlineEmojiSad } from "react-icons/hi";


function LikedVideos() {
  const navigate = useNavigate();
  const [likedVideos, setLikedVideos] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('likedVideos');
    if (saved) {
      setLikedVideos(JSON.parse(saved));
    }
  }, []);

  const handleBack = () => navigate('/home');

  const handleRemoveLike = (videoId) => {
    const updated = likedVideos.filter(video => video.id !== videoId);
    setLikedVideos(updated);
    localStorage.setItem('likedVideos', JSON.stringify(updated));
  };

  const handleVideoClick = (video) => {
    navigate(`/video/${video.id}`, { state: { video } });
  };

  const getThumbnail = (url) => {
    try {
      const id = url.split("embed/")[1].split("?")[0];
      return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
    } catch {
      return "";
    }
  };

  return (
 <div className="liked-container">

<div className="header-box">
       <button className="back-btn" onClick={handleBack}>
          ← Back to Home
      </button>

      <h1 className="title"><FaHeart /> 
 Liked Videos</h1>
        <p className="count">{likedVideos.length} videos</p>
      </div>

      {likedVideos.length === 0 ? (
        <div className="empty-box">
          <h2>No liked videos <HiOutlineEmojiSad /></h2>
          <p>Like videos to see them here</p>
          <button className="browse-btn" onClick={() => navigate('/home')}>
            Browse Videos
          </button>
        </div>
      ) : (
        <div className="grid">
          {likedVideos.map(video => (
            <div key={video.id} className="card">

              <div 
                className="thumb-box"
                onClick={() => handleVideoClick(video)}
              >
                <img 
                  src={getThumbnail(video.url)} 
                  alt={video.title} 
                  className="thumbnail"
                />
                <div className="heart"><FaHeart />
</div>
              </div>

              <div 
                className="info"
                onClick={() => handleVideoClick(video)}
              >
                <h3>{video.title}</h3>
                <p>{video.channel}</p>
                <span>{video.views} views</span>
              </div>

              <button 
                className="remove-btn"
                onClick={() => handleRemoveLike(video.id)}
              >
                Remove
              </button>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default LikedVideos;
