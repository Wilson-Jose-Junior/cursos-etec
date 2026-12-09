function Mensagem({ tipo = 'sucesso', children }) {

  // Cores das mensagens
  const estilos = {
    sucesso: 'bg-green-100 text-green-800',
    erro: 'bg-red-100 text-red-800'
  }

  return (
    <div className={`mt-4 rounded p-3 ${estilos[tipo] || estilos.sucesso}`}>
      {children}
    </div>
  )
}

export default Mensagem