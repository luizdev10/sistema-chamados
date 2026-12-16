import { useState, useEffect } from 'react';
import { Clipboard } from 'lucide-react';
import CardChamado from './componentes/CardChamado';
import { chamadosIniciais } from './data/chamados.js'
import ModalChamado from './componentes/ModalChamado.jsx';
import Formulario from './componentes/formulario.jsx';
import ConfirmacaoEX from './componentes/confimacaoRemove.jsx';


function App() {
  const [chamados, setChamados] = useState(()=> {
    const salvos = localStorage.getItem("chamados")
    return salvos ? JSON.parse(salvos) : chamadosIniciais
  })

  useEffect(()=>{
    localStorage.setItem("chamados", JSON.stringify(chamados))
  }, [chamados])
  
  const [chamadoSelecionado, setChamadoSelecionado] = useState(null)
  const [confirmacaoExcluir, setConfirmacaoExcluir] = useState(false)
  const [openForm, setOpenForm] = useState(false)
  
  const peso = {Alta:1 , Media:2, Baixa:3}
  const ordem = [...chamados].sort((a,b)=> peso[a.prioridade] - peso[b.prioridade])

  const EmAberto = ordem.filter((E) => E.status === "Aberto");
  const EmAndamento = ordem.filter((E) => E.status === "Andamento");
  const Concluido = ordem.filter((E) => E.status === "Resolvido");
  const chamadoAtualizado = chamados.find((a) => a.id === chamadoSelecionado)

  const qtdAberto = EmAberto.length
  const qtdAndamento = EmAndamento.length
  const qtdConcluido = Concluido.length



  const ids = chamados.map((i) => i.id)
  function newChamado(titulo, descricao, prioridade, status) {
    const novoChamado = { id: Math.max(0, ...ids) + 1, titulo: titulo, descricao: descricao, prioridade: prioridade, status: status, data: new Date().toLocaleDateString('en-CA') }
    setChamados([...chamados, novoChamado])
  }

  function removeChamado(id) {
    setChamados(chamados.filter((r) => r.id !== id))
    setChamadoSelecionado(null)
  }

  function alterarStatus(id, newStatus) {
    setChamados(chamados.map((item) => item.id === id ? { ...item, status: newStatus } : item))
  }

  return (
    <>
      <main className='bg-gray-900 w-full h-screen overflow-hidden font-inter'>
        <div className='flex p-3 md:p-5 gap-4 h-full overflow-x-auto snap-x snap-mandatory'>
          {/*em aberto*/}
          <div className='flex flex-col bg-gray-800 w-[85%] shrink-0 snap-center md:w-auto md:shrink md:flex-1 md:max-w-80 items-center pb-5 pt-2 rounded-lg'>
            <h2 className='text-xl font-normal font-bold text-white pb-4'>A Iniciar ({qtdAberto})</h2>
            <div className='[scrollbar-width:thin] [scrollbar-color:#494672ff_transparent] flex flex-col items-center w-full flex-1 min-h-0 overflow-y-auto'>

              {EmAberto.map((item) => (
                <CardChamado key={item.id} chamados={item} onclick={() => setChamadoSelecionado(item.id)} />
              ))}
            </div>


          </div>

          {/*em andamento*/}
          <div className='flex flex-col bg-gray-800 w-[85%] shrink-0 snap-center md:w-auto md:shrink md:flex-1 md:max-w-80 items-center pb-5 pt-2 rounded-lg'>
            <h2 className='text-xl font-normal font-bold text-white pb-4'>Em andamento ({qtdAndamento})</h2>
            <div className='[scrollbar-width:thin] [scrollbar-color:#494672ff_transparent] flex flex-col items-center w-full flex-1 min-h-0 overflow-y-auto'>
              {EmAndamento.map((item) => (
                <CardChamado key={item.id} chamados={item} onclick={() => setChamadoSelecionado(item.id)} />
              ))}

            </div>


          </div>
          {/*em andamento*/}
          <div className='flex flex-col bg-gray-800 w-[85%] shrink-0 snap-center md:w-auto md:shrink md:flex-1 md:max-w-80 items-center pb-5 pt-2 rounded-lg'>
            <h2 className='text-xl font-normal font-bold text-white pb-4'>Concluido ({qtdConcluido})</h2>
            <div className='[scrollbar-width:thin] [scrollbar-color:#494672ff_transparent] flex flex-col items-center w-full flex-1 min-h-0 overflow-y-auto'>

              {Concluido.map((item) => (
                <CardChamado key={item.id} chamados={item} onclick={() => setChamadoSelecionado(item.id)} />
              ))}
            </div>

          </div>


          <button
            type="button"
            aria-label="Abrir chamado"
            title="Abrir chamado"
            className="fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-indigo-600 text-white shadow-lg shadow-black/40 cursor-pointer transition hover:bg-indigo-500 active:scale-[0.97]"
            onClick={() => { setOpenForm(true) }}>
            <Clipboard />
          </button>


        </div>

        {openForm && (
          <Formulario addChamado={newChamado} fechar={() => setOpenForm(false)} close={setOpenForm} />
        )}

        {chamadoAtualizado && (
          <ModalChamado alterar={alterarStatus} chamado={chamadoAtualizado} onfechar={() => setChamadoSelecionado(null)} remover={removeChamado} confirmar={() => setConfirmacaoExcluir(true)} />
        )}
        {confirmacaoExcluir && (
          <ConfirmacaoEX
            chamado={chamadoAtualizado}
            confirmar={() => {
              removeChamado(chamadoAtualizado.id)
              setConfirmacaoExcluir(false)
            }}
            cancelar={() => setConfirmacaoExcluir(false)}
          />

        )}

      </main>
    </>
  )

}
export default App
