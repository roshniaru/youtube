import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import { IoHome } from "react-icons/io5";
import { SiYoutubeshorts } from "react-icons/si";
import { FaHeart } from "react-icons/fa";
import { LuTvMinimalPlay } from "react-icons/lu";
import { GrLogout } from "react-icons/gr";
import { MdYoutubeSearchedFor } from "react-icons/md";
import { CgProfile } from "react-icons/cg";

function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

 
  const userEmailRaw = localStorage.getItem("userEmail");
  const userEmail = userEmailRaw ? userEmailRaw.trim() : null;

 
  let userName = "User";
  if (userEmail) {
    const namePart = userEmail.split("@")[0];
    userName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
  }

  const videos = [
    { id: 1, title: 'React Tutorial for Beginners', channel: 'Tech Guru', views: '100K', url: 'https://www.youtube.com/embed/Tn6-PIqc4UM' },
    { id: 2, title: 'JavaScript Masterclass', channel: 'Code Master', views: '250K', url: 'https://www.youtube.com/embed/W6NZfCO5SIk' },
    { id: 3, title: 'CSS Animation Effects', channel: 'Design Pro', views: '150K', url: 'https://www.youtube.com/embed/YszONjKpgg4' },
    { id: 4, title: 'Node.js Backend Development', channel: 'Full Stack', views: '80K', url: 'https://www.youtube.com/embed/TlB_eWDSMt4' },
    { id: 5, title: 'Python Data Science', channel: 'AI Explorer', views: '300K', url: 'https://www.youtube.com/embed/rfscVS0vtbw' },
    { id: 6, title: 'React Full Course', channel: 'Code IO', views: '100K', url: "https://www.youtube.com/embed/01bEb7R-F4s" },
    { id: 7, title: 'C Programming Full Course', channel: 'Bro Code', views: '80K', url: "https://www.youtube.com/embed/xND0t1pr3KY" },
    { id: 8, title: 'Advanced JavaScript', channel: 'Bro Code', views: '250K', url: "https://www.youtube.com/embed/xTtL8E4LzTQ" },
    { id: 9, title: 'Python Beginner Course', channel: 'Bro Code', views: '300K', url:"https://www.youtube.com/embed/ix9cRaBkVe0" },
    { id: 10, title: 'CSS Full Crash Course', channel: 'Code IO', views: '300K', url:"https://www.youtube.com/embed/l0BTo4VGVVs" },
    { id: 11, title: 'HTML Beginner Tutorial', channel: 'EMC', views: '300K', url:"https://www.youtube.com/embed/FYErehuSuuw" },
    { id: 12, title: 'Pandas Tutorial', channel: 'Bro Code', views: '300K', url:"https://www.youtube.com/embed/VXtjG_GzO7Q" },
  ];

  const filteredVideos = videos.filter(video =>
    video.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleVideoClick = (video) => {
    navigate(`/video/${video.id}`, { state: { video } });
  };

  return (
    <div className="home-container">
      <aside className="sidebar">
        <h2 className="welcome"><CgProfile /> {userName}</h2>
        <div className="sidebar-item active"><IoHome /> Home</div>
        <div className="sidebar-item" onClick={() => navigate('/shorts')}><SiYoutubeshorts /> Shorts</div>
        <div className="sidebar-item" onClick={() => navigate('/liked-videos')}><FaHeart /> Liked Videos</div>
        <div className="sidebar-item" onClick={() => navigate('/subscription')}><LuTvMinimalPlay />
 Subscriptions</div>
        <div className="logout-btn" onClick={() => { localStorage.clear(); navigate('/'); }}><GrLogout /> Logout</div>
      </aside>

      <main className="main-content">
        <div className="search-container">
          <input
            className="search-bar"
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-button" type="button"><MdYoutubeSearchedFor /></button>
        </div>

        <div className="video-grid">
          {filteredVideos.map(video => (
            <div key={video.id} className="video-card" onClick={() => handleVideoClick(video)}>
              <iframe src={video.url} title={video.title} allowFullScreen></iframe>
              <div className="video-info">
                <h4>{video.title}</h4>
                <p>{video.channel} • {video.views} views</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Home;
