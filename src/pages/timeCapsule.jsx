import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/timeCapsule.css';

const TimeCapsule = () => {
  const navigate = useNavigate();

  const handlePageClick = () => {
    navigate('/End'); // 마지막 페이지로 이동
  };

  return (
    <div className="capsule-full-page" onClick={handlePageClick}>
      <div className="capsule-overlay-text">
      </div>
    </div>
  );
};

export default TimeCapsule;