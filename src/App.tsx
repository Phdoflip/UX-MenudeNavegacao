import "./App.css";

function App() {
  return (
    <div>
      <h1>Exercício: Menu de Navegação</h1>
      <nav>
        <ul className="nav">
          <li><a href="#">Home</a></li>
          <li><a href="#">Sobre</a></li>
          <li><a href="#">Contato</a></li>
          <li><a href="#">Perfil</a></li>
        </ul>
      </nav>

      <main className="content">
        <h2>Bem-vindo!</h2>
        <p>Selecione uma página no menu acima.</p>
      </main>
    </div>
  );
}

export default App;