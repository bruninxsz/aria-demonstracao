import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header role="banner">
        <h1>Site acessível</h1>
      </header>
      
      <nav aria-label="Menu de Navegação">
        <ul>
          <li>
            <a href="#produtos">Produtos</a>
          </li>
          <li>
            <a href="#contato">Contato</a>
          </li>
        </ul>
      </nav>

      <main id="conteudoacessivel" role="main">
        <h2>Nossos Produtos</h2>
        <article aria-labelledby="produto1-titulo">
          <h3 id="produto1-titulo">Camiseta</h3>
          <p>Camiseta Estilosa</p>
          <button aria-label="Botão de adicionar camiseta ao carrinho">
            Comprar
          </button>
        </article>

        <article aria-labelledby="produto2-titulo">
          <h3 id="produto2-titulo">Calça Jeans</h3>
          <p>Calça jeans confortável</p>
          <button aria-label="Botão de adicionar calça jeans ao carrinho">
            Comprar
          </button>
        </article>
      </main>

      <section id="contato" aria-labelledby="contato-titulo">
        <h2 id="contato-titulo">Contato</h2>
        <form>
          <div>
            <label htmlFor="nome">Nome:</label>
            <input type="text" id="nome" name="nome" />
          </div>
          <div>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" />
          </div>
          <div>
            <label htmlFor="mensagem">Mensagem:</label>
            <textarea id="mensagem" name="mensagem" rows="4"></textarea>
          </div>
          <button type="submit">Enviar</button>
        </form>
      </section>

      <footer role="contentinfo">
        <p id="copywrit">&copy; 2025 Loja React. Todos os direitos reservados</p>
        <p>Site desenvolvido com acessibilidade: navegação por teclado, contraste adequado, textos alternativos e atributos ARIA.</p>
      </footer>
    </div>
  );
}

export default App;