import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/end.css';
import Button from '../components/button';

const End = () => { 
  const navigate = useNavigate();

  return (
    <div className="final-container">
      <div className="final-content">
        See you on January 1st.
      </div>
      
      <div className="final-footer">
      </div>
    </div>
  );
};

export default End;