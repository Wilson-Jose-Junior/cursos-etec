
function Mensagem({ tipo, children }) {
  const estilos = {
    sucesso: 'bg-green-100 text-green-800',
    erro: 'bg-red-100 text-red-800',
    aviso: 'bg-yellow-100 text-yellow-800'
  }

  return (
    <div className={`mt-4 rounded p-3 ${estilos[tipo] || estilos.aviso}`}>
      {children}
    </div>
  )
}

export default Mensagem
