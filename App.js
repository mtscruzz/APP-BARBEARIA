import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [servicos, setServicos] = useState([]);

  useEffect(() => {
    // Buscar serviços da API usando fetch
    fetch('http://localhost:3333/api/servicos')
      .then(response => response.json())
      .then(data => {
        setServicos(data);
      })
      .catch(error => {
        console.log('API ainda sem rota de serviços:', error);
      });
  }, []);

  return (
    <div className="App">
      <header className="header">
        <div className="crab-icon">🦀</div>
        <h1>CrabBarber</h1>
        <p>Artesãos da navalha desde 2026</p>
        <div className="crab-claws">
          <span className="claw">✂️</span>
          <span className="claw">🦀</span>
          <span className="claw">✂️</span>
        </div>
      </header>

      <main>
        <section className="hero">
          <h2>Bem-vindo à toca do caranguejo</h2>
          <p>Onde estilo e tradição se encontram na beira da praia</p>
        </section>

        <section className="servicos">
          <h2>🦀 Nossos Serviços 🦀</h2>
          <div className="lista-servicos">
            {servicos.length > 0 ? (
              servicos.map(servico => (
                <div key={servico.id} className="card-servico">
                  <div className="card-header">
                    <span className="crab-icon-small">🦀</span>
                  </div>
                  <h3>{servico.nome}</h3>
                  <p className="preco">R$ {servico.preco}</p>
                  <p className="duracao">{servico.duracao} min</p>
                  <button className="btn-agendar">
                    Agendar 🦀
                  </button>
                </div>
              ))
            ) : (
              <p className="carregando">Carregando serviços da toca...</p>
            )}
          </div>
        </section>

        <section className="diferenciais">
          <h2>Por que CrabBarber?</h2>
          <div className="grid-diferenciais">
            <div className="diferencial">
              <span className="emoji">🦀</span>
              <h3>Força de Caranguejo</h3>
              <p>Navalhas afiadas como patas de caranguejo</p>
            </div>
            <div className="diferencial">
              <span className="emoji">🌊</span>
              <h3>Clima de Praia</h3>
              <p>Ambiente descontraído e relaxante</p>
            </div>
            <div className="diferencial">
              <span className="emoji">✂️</span>
              <h3>Estilo Único</h3>
              <p>Cortes que são verdadeiras obras de arte</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>🦀 CrabBarber - O caranguejo mais estiloso da cidade 🦀</p>
        <p>© 2026 - Todos os direitos reservados</p>
      </footer>
    </div>
  );
}

export default App;