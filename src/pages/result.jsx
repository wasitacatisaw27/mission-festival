import React from 'react';
import '../css/Result.css';
import Button from '../components/button';

const Result = ({ userData }) => {
  const dummyResult = {
    verse: "하나님이 널 정말 사랑하신대 야호~!!🥰",
    location: "최준혁씨 코딩하세요 --"
  };

  return (
    <div className="result-container">
      <div className="result-frame-canvas">


        <div className="result-text-area">
          <div className="res-bible-box">
            <h1 className="res-verse-text">{dummyResult.verse}</h1>
            <p className="res-verse-location">{dummyResult.location}</p>
          </div>
        
        </div>
      </div>

      <div className="result-footer">

        
        <Button onClick="/TimeCapsule">next</Button>
      </div>
    </div>
  );
};

export default Result;