//명세서가 없어서 FETCH를 쓸 수가 없어서, 걍 2초 화면 띄움
//필요하면 수정할게


import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Analyzing.css';

const Analyzing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/Result'); 
    }, 2000);//2000동안 유지
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="analyzing-container">
      <div className="analyzing-content">
        <h2 className="analyzing-main-text">Analyzing your message...</h2>
        <p className="analyzing-sub-text">Finding a matching Bible verse....</p>
      </div>
    </div>
  );
};

export default Analyzing;