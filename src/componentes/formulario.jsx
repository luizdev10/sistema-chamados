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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/10 backdrop-blur-[2px]">
            <div className="bg-gray-800 p-5 rounded-lg border border-t-4 border-gray-700 min-w-90">
                <div className="w-full flex justify-between items-center">
                    <h2 className="text-white ">Dados do chamado</h2>
                    <button onClick={fechar}>
                        <X />
                    </button>
                </div>

                <form onSubmit={enviarform} className="flex flex-col gap-2">
                    

                    <label htmlFor="titulo" className="text-gray-300 mt-2">Titulo:</label>
                    <input 
                    id="titulo" 
                    value={titulo}
                    onChange={(e)=>setTitulo(e.target.value)}
                    type="text" 
                    placeholder="Qual o problema?" 
                    className="bg-gray-900 border border-gray-700 text-white rounded p-2" />

                    <label htmlFor="descricao" className="text-gray-300 mt-2">Descrição:</label>
                    <textarea 
                    id="descricao" 
                    value={descricao}
                    onChange={(e)=>setDescricao(e.target.value)}
                    placeholder="Detalhe o seu problema..." 
                    className="bg-gray-900 border border-gray-700 text-white rounded p-2 w-full max-w-md" />


                    <label htmlFor="prioridade" className="text-gray-300 mt-2">Prioridade</label>
                    <select id="prioridade" 
                    value={prioridade}
                    onChange={(e)=>setPrioridade(e.target.value)}
                    className="bg-gray-900 border border-gray-700 text-white rounded p-2">
                        <option value="Baixa" className="bg-gray-400">Baixa</option>
                        <option value="Media" className="bg-gray-400">Media</option>
                        <option value="Alta" className="bg-gray-400">Alta</option>
                    </select>
                    {error && (
                        <p className="text-red-500">{error}</p>
                    )}
                    <button type="submit"  className="mt-3 rounded-lg bg-indigo-600 py-2.5 font-medium text-white cursor-pointer transition hover:bg-indigo-500 active:scale-[0.97]">Criar Chamado</button>
                </form>
            </div>

        </div>


    )
}