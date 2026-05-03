import React from 'react';
import styled from 'styled-components';

const StyledCard = styled.div`
   background: rgba(255, 255, 255, 0.25); /* 시안처럼 더 투명하게 */
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3); /* 아주 얇은 흰 테두리 */
  border-radius: 40px; /* 더 둥글게 */
  padding: 50px 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05); /* 그림자는 아주 연하게 */
  width: 100%;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const GlassCard = ({ children }) => {
  return <StyledCard>{children}</StyledCard>;
};

export default GlassCard;