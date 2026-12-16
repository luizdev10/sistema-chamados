import {formatarId} from '../utils/formatarid.js'

export default function ConfirmacaoEX({chamado, confirmar, cancelar}){
    return(
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/10 backdrop-blur-[2px]">
            <div
            
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-titulo"
                className={`w-full max-w-lg max-h-[90vh] flex flex-col rounded-2xl bg-gray-800 border border-gray-700 border-t-4 shadow-2xl shadow-black/40`}
            >
                <header className="flex items-start justify-between gap-4 p-5 pb-3">
                    <div className="min-w-0">
                        <p className="text-xs font-mono text-gray-500">Chamado #{formatarId(chamado.id)}</p>
                        <h2 id="modal-titulo" className="mt-1 text-xl font-semibold text-gray-50 wrap-break-word">
                           Remover chamado?
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={cancelar}
                        aria-label="Fechar"
                        className="shrink-0 -mr-1 -mt-1 grid size-8 place-items-center rounded-lg text-gray-400 transition hover:bg-gray-700 hover:text-gray-100 focus-visible:outline-2 focus-visible:outline-gray-400"
                    >
                        <svg  viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" >
                            <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                    </button>
                </header>

                

                <div className="mt-4 px-5 overflow-y-auto">
                    <h3 className="text-xs font-medium uppercase tracking-wide text-gray-500">Atenção</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
                       O chamado "{chamado.titulo}" será apagado. Essa ação não pode ser desfeita.
                    </p>
                </div>

                <footer className="mt-5 flex items-center justify-between gap-4 border-t border-gray-700 px-5 py-3">
                    
                    <div className="flex gap-5">
                        <button
                        type="button"
                        onClick={confirmar}
                        className="rounded-lg bg-red-700 px-3.5 py-1.5 text-sm font-medium text-gray-100 transition hover:bg-red-800 active:scale-[0.97]"
                    >
                        Sim, remover
                    </button>
                    <button
                        type="button"
                        onClick={cancelar}
                        className="rounded-lg bg-gray-700 px-3.5 py-1.5 text-sm font-medium text-gray-100 transition hover:bg-gray-600 active:scale-[0.97]"
                    >
                        Cancelar
                    </button>
                    </div>
                    
                </footer>
            </div>
        </div>
    )
}