import Carro from "./assets/Carro.avif"
import  "./App.css"

function App() {
  const loja = "SuperCarros"
  const imagem = Carro;

  return (
    <>
      <header>
        <p>{loja}</p>
        <nav>
          <li>Contato</li>
          <li>Sistema</li>
          <li>Menu</li>
          <li>Login</li>
        </nav>
      </header>

      <section>
        <img src={imagem} alt="" srcset="" />
      </section>
    </>
  )
}

export default App
