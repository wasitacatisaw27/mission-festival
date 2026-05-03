import React from 'react';
import '../css/WriteMessage.css';
import GlassCard from '../components/glasscard';
import Button from '../components/button';
import styled from 'styled-components';

const NoteLine = styled.div`
  width: 100%;
  height: 1px;
  background: rgba(0, 0, 0, 0.08);
  margin-bottom: 31px;
`;

const WriteMessage = ({ message, setMessage }) => {
  return (
    <div className="write-container">
      <GlassCard>
        <div className="write-content">
          <div className="write-header">Dear Message,</div>
          <div className="write-body">
            <textarea 
              className="write-textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              //placeholder=""
            />
            <div className="write-lines">
              {[...Array(6)].map((_, i) => <NoteLine key={i} />)}
            </div>
          </div>
          <div className="write-footer">
            <Button onClick="/analyzing">Submit</Button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default WriteMessage;