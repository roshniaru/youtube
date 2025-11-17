import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Subscription.css';
import { HiOutlineEmojiSad } from "react-icons/hi";
import { LuTvMinimalPlay } from "react-icons/lu";

function Subscriptions() {
  const navigate = useNavigate();
  const [subscribedChannels, setSubscribedChannels] = useState([]);


  useEffect(() => {
    const saved = localStorage.getItem('subscribedChannels');
    if (saved) {
      setSubscribedChannels(JSON.parse(saved));
    }
  }, []);

  const handleUnsubscribe = (channelName) => {
    const updated = subscribedChannels.filter(channel => channel !== channelName);
    setSubscribedChannels(updated);
    localStorage.setItem('subscribedChannels', JSON.stringify(updated));
    alert(`Unsubscribed from ${channelName}`);
  };

  const handleBack = () => navigate('/home');

  const handleChannelClick = (channelName) => {

    alert(`Showing videos from ${channelName}`);
  };

  return (
    <div className="subscriptions-container">
      <div className="subscriptions-header">
        <button onClick={handleBack} className="back-btn">
          ← Back to Home
        </button>
        <h1><LuTvMinimalPlay />
 Your Subscriptions</h1>
        <p className="sub-count">{subscribedChannels.length} channels</p>
      </div>

      {subscribedChannels.length === 0 ? (
        <div className="no-subscriptions">
          <div className="empty-state">
            <h3>No subscriptions yet <HiOutlineEmojiSad /></h3>
            <p>Subscribe to channels from videos to see them here</p>
            <button 
              onClick={() => navigate('/home')}
              className="browse-btn"
            >
              Browse Videos
            </button>
          </div>
        </div>
      ) : (
        <div className="channels-list">
          <h2>Subscribed Channels</h2>
          {subscribedChannels.map((channel, index) => (
            <div key={index} className="channel-card">
              <div 
                className="channel-info"
                onClick={() => handleChannelClick(channel)}
              >
                <div className="channel-avatar">
                  {channel.charAt(0)}
                </div>
                <div className="channel-details">
                  <h3>{channel}</h3>
                  <p>Subscribed</p>
                </div>
              </div>
              <button 
                className="unsubscribe-btn"
                onClick={() => handleUnsubscribe(channel)}
              >
                Unsubscribe
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Subscriptions;