import { useState } from 'react'
import CardChamado from './componentes/CardChamado';
import { chamadosIniciais } from './data/chamados.js'
import ModalChamado from './componentes/ModalChamado.jsx';


function App() {
  const [chamados, setChamados] = useState(chamadosIniciais)
  const [chamadoSelecionado, setChamadoSelecionado] = useState(null)

  const EmAberto = chamados.filter((E) => E.status === "aberto");
  const EmAndamento = chamados.filter((E) => E.status === "andamento");
  const Concluido = chamados.filter((E) => E.status === "resolvido");


  return (
    <>
      <main className='bg-gray-900 w-full h-screen overflow-hidden font-inter'>
        <div className='flex p-3 md:p-5 gap-4 h-full overflow-x-auto snap-x snap-mandatory'>
          {/*em aberto*/}
          <div className='flex flex-col bg-gray-800 w-[85%] shrink-0 snap-center md:w-auto md:shrink md:flex-1 md:max-w-80 items-center pb-5 pt-2 rounded-lg'>
            <h2 className='text-xl font-normal font-bold text-white pb-4'>A Iniciar</h2>
            <div className='[scrollbar-width:thin] [scrollbar-color:#494672ff_transparent] flex flex-col items-center w-full flex-1 min-h-0 overflow-y-auto'>

              {EmAberto.map((item) => (
                <CardChamado key={item.id} chamados={item} onclick={() => setChamadoSelecionado(item)} />
              ))}
            </div>


          </div>

          {/*em andamento*/}
          <div className='flex flex-col bg-gray-800 w-[85%] shrink-0 snap-center md:w-auto md:shrink md:flex-1 md:max-w-80 items-center pb-5 pt-2 rounded-lg'>
            <h2 className='text-xl font-normal font-bold text-white pb-4'>Em andamento</h2>
            <div className='[scrollbar-width:thin] [scrollbar-color:#494672ff_transparent] flex flex-col items-center w-full flex-1 min-h-0 overflow-y-auto'>
              {EmAndamento.map((item) => (
                <CardChamado key={item.id} chamados={item} onclick={() => setChamadoSelecionado(item)} />
              ))}

            </div>


          </div>
          {/*em andamento*/}
          <div className='flex flex-col bg-gray-800 w-[85%] shrink-0 snap-center md:w-auto md:shrink md:flex-1 md:max-w-80 items-center pb-5 pt-2 rounded-lg'>
            <h2 className='text-xl font-normal font-bold text-white pb-4'>Concluido</h2>
            <div className='[scrollbar-width:thin] [scrollbar-color:#494672ff_transparent] flex flex-col items-center w-full flex-1 min-h-0 overflow-y-auto'>

              {Concluido.map((item) => (
                <CardChamado key={item.id} chamados={item} onclick={() => setChamadoSelecionado(item)} />
              ))}
            </div>

          </div>
        </div>
        {chamadoSelecionado && (
          <ModalChamado chamado={chamadoSelecionado} onfechar={() => setChamadoSelecionado(null)} />
        )}
      </main>
    </>
  )
}

export default App
