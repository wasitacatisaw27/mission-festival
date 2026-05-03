import React from 'react';

const Input = ({ name, placeholder, onChange }) => {
  return (
    <input 
      name={name}
      placeholder={placeholder}
      onChange={onChange}
      style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ddd', width: '100%' }}
    />
  );
};

export default Input;