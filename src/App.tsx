import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [mensagem, setMensagem] = useState("Selecione uma página no menu acima.");
  const [fade, setFade] = useState(false);

  const handleClick = (pagina) => {
    // dispara a animação de fade
    setFade(true);
    // atualiza a mensagem após o fade out
    setTimeout(() => {
      setMensagem(`Olá, você está em ${pagina}`);
      setFade(false);
    }, 300); // tempo igual ao da animação no CSS
  };

  return (
    <div>
      <nav>
        <ul className="nav">
          <li>
            <button onClick={() => handleClick("Home")}><span>🏠</span> Home</button>
          </li>
          <li>
           <button onClick={() => handleClick("Sobre")}><span>❗</span> Sobre</button>
          </li>
          <li>
            <button onClick={() => handleClick("Contato")}><span>📅</span> Contato</button>
          </li>
          <li>
            <button onClick={() => handleClick("Perfil")}><span>👤</span> Perfil</button>
          </li>
        </ul>
      </nav>

      <main className="content">
        <h2>Bem-vindo!</h2>
        <p className={fade ? "fade-out" : "fade-in"}>{mensagem}</p>
      </main>
    </div>
  );
}

export default App;
