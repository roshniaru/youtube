import React from 'react';
import {Routes, Route } from 'react-router-dom';
import Loginpage from './Pages/Loginpage';
import Home from './Pages/Home';
import Shorts from './Pages/Shorts';
import VideoPage from './Pages/VideoPage';
import Subcriptions from './Subcription';
import LikedVideos from './Likedvideos';

function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Loginpage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/shorts" element={<Shorts />} />
       <Route path="/video/:id" element={<VideoPage />} />
       <Route path="/subscription" element={<Subcriptions />} />
      <Route path="/liked-videos" element={<LikedVideos />} />

      </Routes>
 
  );
}

export default App;