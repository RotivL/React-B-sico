import './App.css';
import TextoTransformado from './Components/TextoTransformado';'./Components/TextoTransformado'
import BotaoComAlerta from './Components/Botao';

function App() {
  return (
    <>
      <TextoTransformado text="olá mundo" color="blue" />

      <BotaoComAlerta label="Baixar CV" />
    </>
  )
}

export default App
