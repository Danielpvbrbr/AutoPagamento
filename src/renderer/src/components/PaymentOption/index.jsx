import React, { useState } from 'react';
import {
  Container,
  TicketCard,
  PaymentBox,
  ActionButton,
  GlobalStyle,
  Overlay,     // Novo
  ModalBox,    // Novo
  Spinner,     // Novo
  SuccessIcon  // Novo
} from "./styles";

// Recebendo setRoute via props para voltar ao início
function PaymentOption({ setRoute }) {
  const [paymentStatus, setStatus] = useState('IDLE'); // 'IDLE' | 'PROCESSING' | 'SUCCESS'
  const [message, setMessage] = useState('');

  const handlePayment = (type) => {
    // 1. Inicia o Processamento
    setStatus('PROCESSING');

    if (type === 'PIX') {
      setMessage('Aguardando leitura do QR Code...');
    } else {
      setMessage('Aproxime ou insira o cartão...');
    }

    // 2. Simula o tempo de resposta do Pinpad (3 segundos)
    setTimeout(() => {
      setStatus('SUCCESS');
      setMessage('PAGAMENTO APROVADO!');

      // 3. Aguarda um pouco para o usuário ver o sucesso e volta para a Home
      setTimeout(() => {
        if (setRoute) setRoute(0);
        // Caso não tenha passado setRoute, apenas reseta para teste
        else setStatus('IDLE');
      }, 2500);

    }, 3000);
  };

  return (
    <>
      <GlobalStyle />
      <Container>
        <TicketCard>
          <PaymentBox>
            <span>Total a Pagar</span>
            <h1>R$ 18,00</h1>
          </PaymentBox>

          <ActionButton onClick={() => handlePayment('CREDITO')}>
            CRÉDITO
          </ActionButton>

          <ActionButton onClick={() => handlePayment('DEBITO')}>
            DÉBITO
          </ActionButton>

          <ActionButton onClick={() => handlePayment('PIX')}>
            PIX
          </ActionButton>
        </TicketCard>

        {/* --- MODAL DE STATUS --- */}
        {paymentStatus !== 'IDLE' && (
          <Overlay>
            <ModalBox>
              {paymentStatus === 'PROCESSING' ? (
                <>
                  <Spinner />
                  <h2>Processando...</h2>
                  <p>{message}</p>
                </>
              ) : (
                <>
                  <SuccessIcon>
                    {/* SVG de Checkmark simples */}
                    <svg viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </SuccessIcon>
                  <h2 style={{ color: '#00D664' }}>SUCESSO!</h2>
                  <p>{message}</p>
                </>
              )}
            </ModalBox>
          </Overlay>
        )}

      </Container>
    </>
  )
}

export default PaymentOption;
