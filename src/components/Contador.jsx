// importando o Hook useState
import { useState } from "react"

const Contador = () => {

    // HOOK- useState - manipula o estado da variavel
    const [contador,setContador]=useState(0);

  return (
    <>
      <h1>Contagem inicial:{contador}</h1>
      <button onClick={()=>setContador(contador +1)}>Aumentar</button>
      <button onClick={()=>setContador(contador -1)}>Diminuir</button>
    </>
  )
}

export default Contador
