import React, { useState, useEffect } from 'react';
import {
  Container,
  Header,
  TicketCard,
  BarcodeBox,
  ScannedTicketBox,
  SummaryList,
  Row,
  PaymentBox,
  ActionButton,
  SecondaryButton, // ADICIONEI ESTE CARA AQUI
  ButtonGroup,
  GlobalStyle
} from "./styles";
import barras from "../../assets/barras.png";

function Preview({ setRoute }) {
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    let buffer = "";
    let lastKeyTime = Date.now();

    const handleKeyDown = (e) => {
      const currentTime = Date.now();
      if (currentTime - lastKeyTime > 100) buffer = "";
      lastKeyTime = currentTime;

      if (e.key === 'Enter') {
        if (buffer.length > 0) {
          calcularTicketAutomatico(buffer);
          buffer = "";
        }
      } else if (e.key.length === 1) {
        buffer += e.key;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const calcularTicketAutomatico = (codigo) => {
    const agora = new Date();
    const minutosAleatorios = Math.floor(Math.random() * (400 - 20 + 1)) + 20;
    const dataEntrada = new Date(agora.getTime() - minutosAleatorios * 60000);
    const horasPermanencia = Math.floor(minutosAleatorios / 60);
    const minsPermanencia = minutosAleatorios % 60;
    const valorTotal = Math.ceil(minutosAleatorios / 60) * 10.0;

    setTicket({
      codigo: codigo,
      entrada: dataEntrada.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      saida: agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      permanencia: `${horasPermanencia}h ${minsPermanencia}m`,
      valor: valorTotal
    });
  };

  return (
    <>
      <GlobalStyle />
      <Container>
        <TicketCard>
          <Header>
            <h2>{ticket ? "TICKET CONSULTADO" : "AGUARDANDO LEITURA"}</h2>
          </Header>

          {ticket ? (
            <ScannedTicketBox>
              <span>Código Escaneado</span>
              <h2>{ticket.codigo}</h2>
            </ScannedTicketBox>
          ) : (
            <BarcodeBox>
              <img src={barras} alt="Aguardando Leitor" />
            </BarcodeBox>
          )}

          <SummaryList>
            <h3>RESUMO DO TICKET</h3>
            <Row>
              <span>Entrada</span>
              <strong>{ticket ? ticket.entrada : "--:--"}</strong>
            </Row>
            <Row>
              <span>Saída</span>
              <strong>{ticket ? ticket.saida : "--:--"}</strong>
            </Row>
            <Row>
              <span>Permanência</span>
              <strong>{ticket ? ticket.permanencia : "--:--"}</strong>
            </Row>
          </SummaryList>

          <PaymentBox>
            <span>Total a Pagar</span>
            <h1>{ticket ? `R$ ${ticket.valor.toFixed(2).replace('.', ',')}` : "R$ 0,00"}</h1>
          </PaymentBox>
        </TicketCard>

        <ButtonGroup>
          <ActionButton
            disabled={!ticket}
            onClick={() => setRoute(2)}
          >
            {ticket ? "ESCOLHER FORMA DE PAGAMENTO" : "ESCANEIE O TICKET"}
          </ActionButton>

          <SecondaryButton onClick={() => setRoute(0)}>
            VOLTAR AO INÍCIO
          </SecondaryButton>
        </ButtonGroup>
      </Container>
    </>
  );
}

export default Preview;
