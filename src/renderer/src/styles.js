import styled, { createGlobalStyle, keyframes } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    background-color: #121214;
  }
`;

const pulse = keyframes`
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(87, 186, 114, 0.7); }
  70% { transform: scale(1.02); box-shadow: 0 0 0 20px rgba(87, 186, 114, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(87, 186, 114, 0); }
`;

export const Container = styled.div`
  width: 100vw;
  height: 100vh;
  background: #fff;
  font-family: 'Roboto', 'Segoe UI', sans-serif;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const Header = styled.div`
  width: 100%;
  padding: 40px 0;
  background-color: #153F99;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  border-bottom: 1px solid rgba(255,255,255,0.1);

  h4 {
    margin: 5px 0;
    font-size: 3rem;
    font-weight: 800;
    color: #fff;
    text-transform: uppercase;
    letter-spacing: 2px;
    text-shadow: 0 2px 10px rgba(0,0,0,0.5);
    text-align: center;
  }

  span {
    color: #57BA72;
    font-size: 3rem;
    font-weight: 500;
    margin-top: 10px;
    letter-spacing: 5px;
  }
`;

export const Box = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 30px;
`;

export const BigButton = styled.button`
  width: 80%;
  max-width: 500px;
  height: 120px;

  font-size: 2rem;
  font-weight: bold;
  letter-spacing: 1px;
  color: #fff;
  text-transform: uppercase;

  background-color: #00D664;
  border: none;
  border-radius: 60px;
  cursor: pointer;

  box-shadow: 0 10px 30px rgba(0, 214, 100, 0.3);

  transition: all 0.2s ease-in-out;
  animation: ${pulse} 2s infinite;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;

  &:active {
    transform: scale(0.95);
    background-color: #00b353;
  }
  svg {
    width: 40px;
    height: 40px;
  }
`;

export const Footer = styled.div`
  padding: 20px;
  text-align: center;
  color: rgba(255,255,255,0.3);
  font-size: 0.9rem;
`;
export const BackButton = styled.button`
  position: absolute;
  top: 30px;
  left: 30px;
  background: #fff;
  border: 2px solid #153F99;
  color: #153F99;
  padding: 15px 25px;
  border-radius: 12px;
  font-size: 1.2rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.2s;
  z-index: 99; /* Garante que fique acima de tudo */

  &:active {
    transform: scale(0.95);
    background-color: #f0f0f0;
  }

  svg {
    width: 24px;
    height: 24px;
  }
`;
