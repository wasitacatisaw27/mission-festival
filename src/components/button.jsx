import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/button.css';

const Button = ({ onClick, children }) => {
  const navigate = useNavigate();

  const handleClick = () => {

    if (typeof onClick === 'string') {
      navigate(onClick);
    } else if (typeof onClick === 'function') {
      onClick();
    }
  };

  return (
    <button className="custom-button" onClick={handleClick}>
      {children}
    </button>
  );
};

export default Button;