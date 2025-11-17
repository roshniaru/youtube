import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './VideoPage.css';
import { AiFillLike } from "react-icons/ai";
import { AiFillDislike } from "react-icons/ai";
import { IoPersonCircleOutline } from "react-icons/io5";
import { FaRegCommentDots } from "react-icons/fa";
import { HiOutlineEmojiSad } from "react-icons/hi";

function VideoPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const video = location.state?.video;

  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const getSubscribedChannels = () => {
    const saved = localStorage.getItem('subscribedChannels');
    return saved ? JSON.parse(saved) : [];
  };


  const getLikedVideos = () => {
    const saved = localStorage.getItem('likedVideos');
    return saved ? JSON.parse(saved) : [];
  };


  useEffect(() => {
    if (video) {
      const subscribedChannels = getSubscribedChannels();
      setIsSubscribed(subscribedChannels.includes(video.channel));

      const likedVideos = getLikedVideos();
      const isVideoLiked = likedVideos.some(v => v.id === video.id);
      setIsLiked(isVideoLiked);

      if (isVideoLiked) {
        setLikes(1);
      }
    }
  }, [video]);

  if (!video) {
    return (
      <div className="video-page">
        <h2>No video selected <HiOutlineEmojiSad /></h2>
        <button onClick={() => navigate('/home')}>⬅ Back to Home</button>
      </div>
    );
  }

  const handleLike = () => {
    const likedVideos = getLikedVideos();
    
    if (isLiked) {
 
      setLikes(likes - 1);
      setIsLiked(false);
      
      const updated = likedVideos.filter(v => v.id !== video.id);
      localStorage.setItem('likedVideos', JSON.stringify(updated));
      console.log('Video removed from liked videos:', video.id);
    } else {
  
      setLikes(likes + 1);
      setIsLiked(true);
      
      const updated = [...likedVideos, {
        id: video.id,
        title: video.title,
        channel: video.channel,
        views: video.views,
        url: video.url
      }];
      localStorage.setItem('likedVideos', JSON.stringify(updated));
      console.log('Video added to liked videos:', video.id);
   
      if (isDisliked) {
        setDislikes(dislikes - 1);
        setIsDisliked(false);
      }
    }
  };

  const handleDislike = () => {
    if (isDisliked) {

      setDislikes(dislikes - 1);
      setIsDisliked(false);
    } else {

      setDislikes(dislikes + 1);
      setIsDisliked(true);
   
      if (isLiked) {
        setLikes(likes - 1);
        setIsLiked(false);
        
   
        const likedVideos = getLikedVideos();
        const updated = likedVideos.filter(v => v.id !== video.id);
        localStorage.setItem('likedVideos', JSON.stringify(updated));
      }
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (newComment.trim() !== "") {
      setComments([...comments, newComment]);
      setNewComment("");
    }
  };

  const handleSubscribe = () => {
    const subscribedChannels = getSubscribedChannels();
    
    if (isSubscribed) {
 
      const updated = subscribedChannels.filter(channel => channel !== video.channel);
      localStorage.setItem('subscribedChannels', JSON.stringify(updated));
      setIsSubscribed(false);
    } else {

      const updated = [...subscribedChannels, video.channel];
      localStorage.setItem('subscribedChannels', JSON.stringify(updated));
      setIsSubscribed(true);
    }
  };

  return (
    <div className="video-page">
      <button className="back-btn" onClick={() => navigate('/home')}>⬅ Back to Home</button>
      
      <div className="video-player">
        <iframe 
          width="100%" 
          height="500" 
          src={video.url}
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <div className="video-details">
        <h2>{video.title}</h2>
        <p>Channel: {video.channel}</p>
        <p>{video.views} views</p>

        <div className="action-buttons">
          <div className="like-dislike-buttons">
            <button 
              className={`like-btn ${isLiked ? 'liked' : ''}`}
              onClick={handleLike}
            >
              {isLiked ? <AiFillLike /> : <AiFillLike />}  ({likes})
            </button>
            
            <button 
              className={`dislike-btn ${isDisliked ? 'disliked' : ''}`}
              onClick={handleDislike}
            >
              {isDisliked ? <AiFillDislike /> : <AiFillDislike />} ({dislikes})
            </button>
          </div>
          
          <button 
            className={`subscribe-btn ${isSubscribed ? 'subscribed' : ''}`}
            onClick={handleSubscribe}
          >
            {isSubscribed ? '✅ Subscribed' : '🔔 Subscribe'}
          </button>
        </div>
      </div>

      <div className="comment-section">
        <h3>Comments <FaRegCommentDots /></h3>
        <form onSubmit={handleCommentSubmit}>
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button type="submit">Post</button>
        </form>

        <div className="comment-list">
          {comments.length === 0 ? (
            <p>No comments yet. Be the first to comment!</p>
          ) : (
            comments.map((comment, index) => (
              <div key={index} className="comment-item">
                <p><IoPersonCircleOutline /> {comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default VideoPage;