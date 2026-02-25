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
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(0, 214, 100, 0.7); }
  70% { transform: scale(1.02); box-shadow: 0 0 0 15px rgba(0, 214, 100, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(0, 214, 100, 0); }
`;

export const Container = styled.div`
  width: 100vw;
  height: 100vh;
  background: #F0F5FF;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem; /* Gap pequeno para o Card não ficar longe dos botões */
`;

// DEFINA O ACTIONBUTTON ANTES DO SECONDARY
export const ActionButton = styled.button`
  width: 90%;
  max-width: 500px;
  height: 90px; /* Reduzi um pouco a altura */
  background-color: #00D664;
  color: #fff;
  font-size: 1.6rem;
  font-weight: bold;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  text-transform: uppercase;
  box-shadow: 0 10px 30px rgba(0, 214, 100, 0.3);
  animation: ${pulse} 2s infinite;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  &:active {
    transform: scale(0.98);
    background-color: #00b353;
  }

  &:disabled {
    background-color: #ccc;
    animation: none;
    cursor: not-allowed;
    box-shadow: none;
  }
`;

// AGORA SIM PODE USAR styled(ActionButton)
export const SecondaryButton = styled(ActionButton)`
  background-color: #153F99;
  height: 60px;
  font-size: 1.2rem;
  animation: none;
  box-shadow: none;
  margin-top: 20px;

  &:active {
    background-color: #444;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 10px;
  margin-top: 20px;
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 1.5rem;
  width: 100%;

  h2 {
    color: #000;
    font-size: 2.2rem;
    margin: 0;
    text-transform: uppercase;
    font-weight: 800;
  }
`;

export const TicketCard = styled.div`
  width: 90%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const BarcodeBox = styled.div`
  background-color: #fff;
  border-radius: 8px;
  margin-bottom: 20px;
  width: 100%;
  height: 120px;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    width: 80%;
    height: 80px;
    object-fit: contain;
  }
`;

export const ScannedTicketBox = styled.div`
  background-color: #f8f9fa;
  border: 3px dashed #153F99;
  border-radius: 8px;
  margin-bottom: 20px;
  width: 100%;
  height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  span {
    font-size: 0.9rem;
    color: #666;
    font-weight: bold;
    text-transform: uppercase;
  }

  h2 {
    font-size: 2rem;
    color: #153F99;
    margin: 0;
    letter-spacing: 4px;
    font-family: 'Courier New', Courier, monospace;
  }
`;

export const SummaryList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background-color: #fff;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 20px;
  border-bottom: 2px dashed #ccc;
`;

export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  span { font-size: 1.1rem; }
  strong { font-size: 1.2rem; font-weight: 700; }
`;

export const PaymentBox = styled.div`
  text-align: center;
  width: 100%;
  background-color: #153F99;
  border-radius: 12px;
  padding: 15px;

  span {
    color: #fff;
    font-size: 1.2rem;
    text-transform: uppercase;
  }

  h1 {
    font-size: 3.5rem;
    color: #fff;
    margin: 5px 0 0 0;
  }
`;

export const Footer = styled.div`
  color: #7c7c8a;
  font-size: 0.9rem;
  margin-top: 20px;
`;
