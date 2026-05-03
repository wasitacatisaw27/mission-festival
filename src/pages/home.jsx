import React from 'react';
import '../css/home.css'; // css 폴더에서 가져오기
import Button from '../components/button';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">
          Send (yourself a) <br />
          <span className="home-title-accent">Me(ssage)</span>
        </h1>

        <div className="home-button-wrapper">
          <Button onClick="/login">
            Sign in to Start
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Home;