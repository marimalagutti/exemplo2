import React from 'react'

const Botao = () => {

    // arrow function clicar botão
    const handleClick=()=>{
        alert("Você clicou no botão componente")
    }

  return (
    <>
    {/* elemento botão chamando a função com evento */}
    <button onClick={handleClick}>Botão Componente</button>
    </>
  )
}

export default Botao
