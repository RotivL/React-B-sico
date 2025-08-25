const BotaoComAlerta = ({label}) => {
      return (
    <button className="BotaoComAlerta" onClick={() => alert("A label desse botão é " + label)}>
        {label}
    </button>
    )
}

export default BotaoComAlerta;