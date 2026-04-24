"use client";

import { useState, useEffect } from "react";

  
type Produto = {
  id: number;
  nome: string;
  preco: number;
  imagem: string;
  categoria: string;     // masculino / feminino
  subcategoria: string;  // camisetas / vestidos / etc
};

export default function Home() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [imagem, setImagem] = useState("")
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [categoria, setCategoria] = useState("");
  const [subcategoria, setSubcategoria] = useState("");  
  useEffect(() => {
    const dados = localStorage.getItem("produtos");
    if (dados) {
    setProdutos(JSON.parse(dados));
}
}, []);
    useEffect(() => {
    localStorage.setItem("produtos", JSON.stringify(produtos));
},  [produtos]);

  function adicionarProduto() {
    if (!nome || !preco || !categoria || !subcategoria) return;

      const novo: Produto = {
    id: Date.now(),
    nome,
    preco: Number(preco),
    imagem,
    categoria,
    subcategoria,
  };

    setProdutos([...produtos, novo]);
    setNome("");
    setPreco("");
    setCategoria("");
    setSubcategoria("");
  }


  function removerProduto(id: number) {
    setProdutos(produtos.filter((p) => p.id !== id));
  }

function editarProduto(produto: Produto) {
  setNome(produto.nome);
  setPreco(String(produto.preco));
  setImagem(produto.imagem);
  setCategoria(produto.categoria);
  setSubcategoria(produto.subcategoria);
  setEditandoId(produto.id);
}

  function atualizarProduto() {
  if (editandoId === null) return;

  setProdutos(
    produtos.map((p) =>
      p.id === editandoId
        ? {
    ...p,
    nome,
    preco: Number(preco),
    imagem,
    categoria,
    subcategoria,
  }
        : p
    )
  );

  setNome("");
  setPreco("");
  setImagem("");
  setEditandoId(null);
  setCategoria("");
  setSubcategoria("");
}

  function salvar() {
    if (editandoId) {
      atualizarProduto();
    } else {
      adicionarProduto();
    }
  }

  return (
    <div className="min-h-screen bg-[url('/cabra.jpg')] bg-cover bg-center flex items-center justify-center p-6">

      {/* CARD PRINCIPAL */}
      <div className="w-full max-w-xl bg-white/80 backdrop-blur-md border border-emerald-100 rounded-2xl shadow-xl p-6 space-y-6">

        {/* TÍTULO */}
        <h1 className="text-3xl font-bold text-emerald-800 text-center">
          HF Clothers
        </h1>

        <p className="text-center text-emerald-600 text-sm">
          Cadastro de produtos
        </p>

        {/* FORMULÁRIO */}
        <div className="space-y-3">
          <input
            className="w-full p-3 rounded-xl border border-emerald-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
            placeholder="Nome da roupa"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <input
            className="w-full p-3 rounded-xl border border-emerald-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
            placeholder="Preço"
            type="number"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
          />
          <input
          className="w-full p-3 rounded-xl border border-emerald-200"
          placeholder="URL da imagem"
          value={imagem}
          onChange={(e) => setImagem(e.target.value)}
           />
           <select
            value={categoria}
            onChange={(e) => {
              setCategoria(e.target.value);
              setSubcategoria(""); // 🔥 isso aqui é essencial
            }}
            className="w-full p-3 rounded-xl border border-emerald-200"
>
            <option value="">Selecione a categoria</option>
            <option value="masculino">Masculino</option>
            <option value="feminino">Feminino</option>
          </select>

          <select
          value={subcategoria}
          onChange={(e) => setSubcategoria(e.target.value)}
          disabled={!categoria}
          className="w-full p-3 rounded-xl border border-emerald-200"
>
            
            <option value="">Selecione a subcategoria</option>

            {categoria === "masculino" && (
              <>
                <option value="camisetas">Camisetas</option>
                <option value="camisas">Camisas</option>
                <option value="blazers">Blazers</option>
              </>
            )}

            {categoria === "feminino" && (
              <>
                <option value="blusas">Blusas</option>
                <option value="vestidos">Vestidos</option>
                <option value="casacos">Casacos</option>
              </>
            )}
          </select>

          <button
            onClick={salvar}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition"
          >
            {editandoId ? "Atualizar Produto" : "Adicionar Produto"}
          </button>
        </div>

        {/* LISTA */}
        <div className="space-y-3">
          {produtos.length === 0 ? (
            <p className="text-center text-emerald-500 text-sm">
              Nenhum produto cadastrado
            </p>
          ) : (
            produtos.map((p) => (
              <div
                key={p.id}
                className="flex justify-between items-center p-4 rounded-xl border border-emerald-100 bg-emerald-50 hover:bg-emerald-100 transition"
              >
                <div>
                <p className="font-medium text-emerald-900">{p.nome}</p>
                <p className="text-sm text-emerald-700">R$ {p.preco}</p>
                <p className="text-xs text-emerald-600">
                    {p.categoria} / {p.subcategoria}
                </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => editarProduto(p)}
                    className="text-emerald-700 hover:text-emerald-900 font-medium"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => removerProduto(p.id)}
                    className="text-red-500 hover:text-red-700 font-medium"
                  >
                    Remover
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}