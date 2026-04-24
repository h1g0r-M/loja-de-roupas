"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
type Produto = {
  id: number;
  nome: string;
  preco: number;
  imagem: string;
  categoria: string;
  subcategoria: string;
};

type ItemCarrinho = {
  produto: Produto;
  quantidade: number;
};

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [filtro, setFiltro] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("");

  // carregar produtos
  useEffect(() => {
    const dados = localStorage.getItem("produtos");
    if (dados) setProdutos(JSON.parse(dados));
  }, []);

  // carregar carrinho
  useEffect(() => {
    const dados = localStorage.getItem("carrinho");
    if (dados) setCarrinho(JSON.parse(dados));
  }, []);

  // salvar carrinho
  useEffect(() => {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
  }, [carrinho]);

  const filtrados = produtos.filter(
    (p) =>
      (categoriaFiltro === "" || p.categoria === categoriaFiltro) &&
      (filtro === "" || p.subcategoria === filtro)
  );

  function adicionarAoCarrinho(produto: Produto) {
    const existe = carrinho.find(
      (item) => item.produto.id === produto.id
    );

    if (existe) {
      setCarrinho(
        carrinho.map((item) =>
          item.produto.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      );
    } else {
      setCarrinho([...carrinho, { produto, quantidade: 1 }]);
    }
  }

  function removerDoCarrinho(id: number) {
    setCarrinho(carrinho.filter((item) => item.produto.id !== id));
  }

  const total = carrinho.reduce(
    (acc, item) => acc + item.produto.preco * item.quantidade,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}
      <header className="bg-white shadow px-6 py-3 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-black">
          HF Clothers
        </h1>

        <nav className="hidden md:flex gap-6 text-gray-600 font-medium">
          <button
            onClick={() => {
              setCategoriaFiltro("feminino");
              setFiltro("");
            }}
            className="hover:text-black"
          >
            Feminino
          </button>

          <button
            onClick={() => {
              setCategoriaFiltro("masculino");
              setFiltro("");
            }}
            className="hover:text-black"
          >
            Masculino
          </button>
        </nav>

        <div className="flex items-center gap-2 font-semibold">
          🛒 <span>{carrinho.length}</span>
        </div>
      </header>

      {/* CARRINHO */}
      <div className="bg-white p-4 shadow-sm border-b">
        <h2 className="font-semibold text-lg mb-2">Carrinho</h2>

        {carrinho.length === 0 ? (
          <p className="text-gray-400">Seu carrinho está vazio</p>
        ) : (
          carrinho.map((item) => (
            <div
              key={item.produto.id}
              className="flex justify-between text-sm mb-1"
            >
              <span>
                {item.produto.nome} x{item.quantidade}
              </span>

              <button
                onClick={() =>
                  removerDoCarrinho(item.produto.id)
                }
                className="text-red-500 hover:underline"
              >
                remover
              </button>
            </div>
          ))
        )}

        <p className="mt-2 font-bold">
          Total: R$ {total.toFixed(2)}
        </p>
      </div>

      {/* FILTRO MOBILE */}
      <div className="md:hidden flex gap-2 p-4 overflow-x-auto">
        <button
          onClick={() => setCategoriaFiltro("feminino")}
          className="bg-pink-200 px-3 py-1 rounded"
        >
          Feminino
        </button>

        <button
          onClick={() => setCategoriaFiltro("masculino")}
          className="bg-blue-200 px-3 py-1 rounded"
        >
          Masculino
        </button>
      </div>

      {/* GRID */}
      <main className="p-6">
        {filtrados.length === 0 ? (
          <p>Nenhum produto encontrado</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtrados.map((p) => (
  <div
    key={p.id}
    className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition overflow-hidden"
  >
    <Link href={`/produtos/${p.id}`}>
      <div className="cursor-pointer">
        <div className="overflow-hidden">
          <img
            src={p.imagem}
            alt={p.nome}
            className="w-full h-56 object-cover hover:scale-105 transition duration-300"
          />
        </div>

        <div className="p-3">
          <h2 className="text-sm font-medium text-gray-800">
            {p.nome}
          </h2>

          <p className="text-lg font-bold text-black mt-1">
            R$ {p.preco}
          </p>
        </div>
      </div>
    </Link>

    {/* BOTÃO FORA DO LINK */}
    <div className="p-3 pt-0">
      <button
        onClick={() => adicionarAoCarrinho(p)}
        className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
      >
        Adicionar ao carrinho
      </button>
    </div>
  </div>
              ))}
          </div>
        )}
      </main>
    </div>
  );
}
