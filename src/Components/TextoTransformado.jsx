const TextoTransformado = ({text, color}) =>{
    return (
    <div className="TextoTransformado" style={{ color: color }}>
    {text.toUpperCase()}
    </div>
    )
}



export default TextoTransformado;