import { X } from "lucide-react";
import { useState } from "react";
export default function Formulario({ fechar, addChamado, close }) {
    const [titulo, setTitulo] = useState("")
    const [descricao, setDescricao] = useState("")
    const [prioridade, setPrioridade ] = useState("Baixa")
    const [status, setStatus] = useState("Aberto")
    const [error, setError] = useState("")

    const enviarform = (w) => {

        w.preventDefault()

        if(titulo.trim() === ""){
            setError("Preencha o campo titulo")
            return;
        }
        if(descricao.trim() === ""){
            setError("Descreva o que o seu chamado!!")
            return;
        }

        setTitulo("")
        setDescricao("")
        addChamado(titulo, descricao, prioridade, status)
        close(false)
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]">
            <div className="w-full max-w-md bg-gray-800 p-5 rounded-2xl border border-t-4 border-gray-700 border-t-indigo-500 shadow-2xl shadow-black/40">
                <div className="w-full flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-white">Novo chamado</h2>
                    <button type="button" aria-label="Fechar" onClick={fechar} className="grid size-8 place-items-center rounded-lg text-gray-400 cursor-pointer transition hover:bg-gray-700 hover:text-gray-100">
                        <X className="size-5" />
                    </button>
                </div>

                <form onSubmit={enviarform} className="flex flex-col gap-2">
                    

                    <label htmlFor="titulo" className="mt-2 text-sm font-medium text-gray-300">Título</label>
                    <input 
                    id="titulo" 
                    value={titulo}
                    onChange={(e)=>setTitulo(e.target.value)}
                    type="text" 
                    placeholder="Qual o problema?" 
                    className="bg-gray-900 border border-gray-700 text-white rounded-lg p-2.5 text-sm outline-none focus:border-indigo-500" />

                    <label htmlFor="descricao" className="mt-2 text-sm font-medium text-gray-300">Descrição</label>
                    <textarea 
                    id="descricao" 
                    value={descricao}
                    onChange={(e)=>setDescricao(e.target.value)}
                    placeholder="Detalhe o seu problema..." 
                    className="bg-gray-900 border border-gray-700 text-white rounded-lg p-2.5 text-sm outline-none focus:border-indigo-500 w-full min-h-24" />


                    <label htmlFor="prioridade" className="mt-2 text-sm font-medium text-gray-300">Prioridade</label>
                    <select id="prioridade" 
                    value={prioridade}
                    onChange={(e)=>setPrioridade(e.target.value)}
                    className="bg-gray-900 border border-gray-700 text-white rounded-lg p-2.5 text-sm outline-none focus:border-indigo-500">
                        <option value="Baixa" className="bg-gray-400">Baixa</option>
                        <option value="Media" className="bg-gray-400">Media</option>
                        <option value="Alta" className="bg-gray-400">Alta</option>
                    </select>
                    {error && (
                        <p className="text-sm text-red-400">{error}</p>
                    )}
                    <button type="submit"  className="mt-3 rounded-lg bg-indigo-600 py-2.5 font-medium text-white cursor-pointer transition hover:bg-indigo-500 active:scale-[0.97]">Criar Chamado</button>
                </form>
            </div>

        </div>


    )
}