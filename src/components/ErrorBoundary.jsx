import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Evita expor stack traces sensíveis na interface em produção
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '64px 24px', textAlign: 'center', color: '#474747' }}>
          <h1 style={{ fontSize: '24px', marginBottom: '12px' }}>
            Algo inesperado aconteceu
          </h1>
          <p style={{ fontSize: '15px', marginBottom: '20px' }}>
            Recarregue a página ou volte para a tela inicial.
          </p>
          <a
            href="/"
            style={{
              display: 'inline-block',
              padding: '10px 24px',
              backgroundColor: '#C92071',
              color: '#FFFFFF',
              borderRadius: '4px',
              fontWeight: 700,
              fontSize: '14px',
            }}
          >
            Voltar para o início
          </a>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
