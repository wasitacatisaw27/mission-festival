import './App.css';

import React, { useState,useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

//페이지 불러오기
import Home from './pages/home';
import Login from './pages/login';
import WriteMessage from './pages/writeMessage';
import Analyzing from './pages/analyzing';
import Result from './pages/result';
import TimeCapsule from './pages/timeCapsule';
import End from './pages/end';


function App() {

//사용자 정보(로그인, 편지) 저장
  const [userData, setUserData] = useState({ name: '', phone: '' });
  const [message, setMessage] = useState('');
  

  return (
    <Router>
      <Routes>
        {/*1. 홈-시작 화면*/}
        <Route path="/" element={<Home />} />
        {/* 로그인 화면*/}
        <Route path="/login" element={<Login setUserData={setUserData} />} />
        {/* 2. 메시지 작성 화면 */}
        <Route path="/write" element={<WriteMessage message={message} setMessage={setMessage} />} />

        {/* 3. 로딩/분석 화면 */}
        <Route path="/analyzing" element={<Analyzing />} />

        {/* 4. 결과 확인 화면 */}
        <Route  path="/result" element={<Result userData={userData} message={message} />} />

        {/* 5. 타임캡슐 화면 */}
        <Route path="/timeCapsule" element={<TimeCapsule />} />

        {/* 6. 엔딩 화면 */}
        <Route path="/end" element={<End />} />
      </Routes>
    </Router>
  );
}

export default App;