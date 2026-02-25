import { useState } from "react";
import PaymentOption from "./components/PaymentOption";
import Preview from "./components/Preview";
import { Container, Header, Box, BigButton, Footer, GlobalStyle } from "./styles";

function App() {
  const [route, setRoute] = useState(0)

  const onView = () => {
    switch (route) {
      case 0: return <Box>
        <BigButton onClick={() => setRoute(1)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
          TOQUE PARA INICIAR
        </BigButton>
      </Box>
      case 1: return <Preview setRoute={setRoute} />
      case 2: return <PaymentOption setRoute={setRoute} />
      default:
        return <Box>
          <BigButton onClick={() => setRoute(1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            TOQUE PARA INICIAR
          </BigButton>
        </Box>
    }
  }
  return (
    <>
      <GlobalStyle />
      <Container>
        <Header>
          <h4>Autoatendimento</h4>
          <span>ESTACIONAMENTO</span>
        </Header>
        {
          onView()
        }
        <Footer>
          Disnibra
        </Footer>
      </Container>
    </>
  )
}

export default App;
