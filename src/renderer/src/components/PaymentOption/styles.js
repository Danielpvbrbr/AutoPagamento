import styled, { createGlobalStyle, keyframes } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    background-color: #121214;
    font-family: 'Roboto', sans-serif;
  }
`;

const pulse = keyframes`
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(21, 63, 153, 0.7); }
  70% { transform: scale(1.02); box-shadow: 0 0 0 15px rgba(21, 63, 153, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(21, 63, 153, 0); }
`;

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const popIn = keyframes`
  0% { transform: scale(0.5); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
`;

export const Container = styled.div`
  width: 100vw;
  height: 100vh;
  background: #F0F5FF;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10rem;
`;

export const TicketCard = styled.div`
  width: 90%;
  max-width: 500px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #000;
`;

export const PaymentBox = styled.div`
  text-align: center;
  width: 100%;
  background-color: #153F99;
  border-radius: 10px;
  padding: 5pt;
  margin-bottom: 2rem;
  box-shadow: 0 10px 20px rgba(21, 63, 153, 0.3);

  span {
    display: block;
    color: #fff;
    font-size: 2rem;
    text-transform: uppercase;
    letter-spacing: 2px;
    margin: 5px;
  }

  h1 {
    font-size: 4rem;
    color: #fff;
    margin: 0;
    font-weight: bold;
  }
`;

export const ActionButton = styled.button`
  width: 100%;
  max-width: 500px;
  height: 100px;
  background-color: #153F99;
  color: #fff;
  font-size: 1.8rem;
  font-weight: bold;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  text-transform: uppercase;
  box-shadow: 0 10px 30px rgba(21, 63, 153, 0.3);
  animation: ${pulse} 2s infinite;
  margin-top: 10px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:active {
    transform: scale(0.98);
    background-color: #0e2a66;
  }
`;

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
  animation: ${popIn} 0.3s ease-out;
`;

export const ModalBox = styled.div`
  width: 80%;
  max-width: 400px;
  background-color: #fff;
  padding: 40px;
  border-radius: 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20px 50px rgba(0,0,0,0.5);

  h2 {
    color: #153F99;
    font-size: 2rem;
    margin: 20px 0 10px 0;
  }

  p {
    color: #666;
    font-size: 1.2rem;
    margin: 0;
  }
`;

export const Spinner = styled.div`
  border: 8px solid #f3f3f3;
  border-top: 8px solid #153F99;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  animation: ${spin} 1s linear infinite;
`;

export const SuccessIcon = styled.div`
  width: 80px;
  height: 80px;
  background-color: #00D664;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 20px rgba(0, 214, 100, 0.4);
  animation: ${popIn} 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);

  svg {
    width: 50px;
    height: 50px;
    stroke: #fff;
    stroke-width: 3;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
`;
