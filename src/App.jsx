import { useState } from 'react';
import { Clipboard } from 'lucide-react';
import CardChamado from './componentes/CardChamado';
import { chamadosIniciais } from './data/chamados.js'
import ModalChamado from './componentes/ModalChamado.jsx';
import Formulario from './componentes/formulario.jsx';
import ConfirmacaoEX from './componentes/confimacaoRemove.jsx';


function App() {
  const [chamados, setChamados] = useState(chamadosIniciais)
  const [chamadoSelecionado, setChamadoSelecionado] = useState(null)
  const [confirmacaoExcluir, setConfirmacaoExcluir] = useState(false)
  const [openForm, setOpenForm] = useState(false)

  const EmAberto = chamados.filter((E) => E.status === "Aberto");
  const EmAndamento = chamados.filter((E) => E.status === "Andamento");
  const Concluido = chamados.filter((E) => E.status === "Resolvido");
  const chamadoAtualizado = chamados.find((a) => a.id === chamadoSelecionado)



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
            <h2 className='text-xl font-normal font-bold text-white pb-4'>A Iniciar</h2>
            <div className='[scrollbar-width:thin] [scrollbar-color:#494672ff_transparent] flex flex-col items-center w-full flex-1 min-h-0 overflow-y-auto'>

              {EmAberto.map((item) => (
                <CardChamado key={item.id} chamados={item} onclick={() => setChamadoSelecionado(item.id)} />
              ))}
            </div>


          </div>

          {/*em andamento*/}
          <div className='flex flex-col bg-gray-800 w-[85%] shrink-0 snap-center md:w-auto md:shrink md:flex-1 md:max-w-80 items-center pb-5 pt-2 rounded-lg'>
            <h2 className='text-xl font-normal font-bold text-white pb-4'>Em andamento</h2>
            <div className='[scrollbar-width:thin] [scrollbar-color:#494672ff_transparent] flex flex-col items-center w-full flex-1 min-h-0 overflow-y-auto'>
              {EmAndamento.map((item) => (
                <CardChamado key={item.id} chamados={item} onclick={() => setChamadoSelecionado(item.id)} />
              ))}

            </div>


          </div>
          {/*em andamento*/}
          <div className='flex flex-col bg-gray-800 w-[85%] shrink-0 snap-center md:w-auto md:shrink md:flex-1 md:max-w-80 items-center pb-5 pt-2 rounded-lg'>
            <h2 className='text-xl font-normal font-bold text-white pb-4'>Concluido</h2>
            <div className='[scrollbar-width:thin] [scrollbar-color:#494672ff_transparent] flex flex-col items-center w-full flex-1 min-h-0 overflow-y-auto'>

              {Concluido.map((item) => (
                <CardChamado key={item.id} chamados={item} onclick={() => setChamadoSelecionado(item.id)} />
              ))}
            </div>

          </div>


          <button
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
