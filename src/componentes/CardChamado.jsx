import {formatarId} from '../utils/formatarid.js'
export default function CardChamado({ chamados, onclick }) {

    const Prioridades = {
        Baixa: { borda: "border-l-green-400", font: "text-green-400", badge: "bg-green-400/15 text-green-300"},
        Media: { borda: "border-l-yellow-400", font: "text-yellow-400", badge: "bg-yellow-400/15 text-yellow-200"},
        Alta: { borda: "border-l-red-500", font: "text-red-700", badge: "bg-red-400/15 text-red-400"}
    }
    const estilos = Prioridades[chamados.prioridade]
    return (
        <>
            <div onClick={onclick} className={`group shrink-0 h-35 w-[calc(100%-1rem)] m-2 p-3 flex flex-col justify-between rounded-xl bg-gray-800 border border-gray-700 border-l-4 ${estilos.borda} shadow-md shadow-black/20 cursor-pointer transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30 active:translate-y-0`}>
                <div className="min-w-0">
                    <h2 className={`text-base font-semibold text-gray-100 truncate`}>
                        {chamados.titulo}
                    </h2>
                    <p className="mt-1 text-sm leading-snug text-gray-400 line-clamp-2">
                        {chamados.descricao}
                    </p>
                </div>

                <div className="flex items-center justify-between">
                    <p className="text-xs font-mono text-gray-500">#{formatarId(chamados.id)}</p>
                    <p className={`items-center gap-1.5 rounded-full ${estilos.badge} px-2.5 py-0.5 text-xs font-medium `}>

                        {chamados.prioridade}
                    </p>
                </div>
            </div>
        </>
    )
}
