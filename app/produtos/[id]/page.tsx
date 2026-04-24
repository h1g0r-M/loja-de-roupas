"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Produto = {
  id: number;
  nome: string;
  preco: number;
  imagem: string;
  categoria: string;
  subcategoria: string;
};

export default function ProdutoPage() {
  const params = useParams();
  const [produto, setProduto] = useState<Produto | null>(null);

  useEffect(() => {
    const dados = localStorage.getItem("produtos");

    if (dados) {
      const lista: Produto[] = JSON.parse(dados);

      const encontrado = lista.find(
        (p) => String(p.id) === params.id
      );

      console.log("ID URL:", params.id);
      console.log("Lista:", lista);
      console.log("Encontrado:", encontrado);

      if (encontrado) {
        setProduto(encontrado);
      }
    }
  }, [params]);

  if (!produto) {
    return <p className="p-6">Produto não encontrado</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="bg-white p-6 rounded-2xl shadow max-w-4xl w-full grid md:grid-cols-2 gap-6">

        <img
          src={produto.imagem}
          alt={produto.nome}
          className="w-full h-96 object-cover rounded-xl"
        />

        <div>
          <h1 className="text-2xl font-bold">{produto.nome}</h1>

          <p className="text-xl font-semibold mt-2">
            R$ {produto.preco}
          </p>

          <p className="text-gray-500 mt-2">
            {produto.categoria} / {produto.subcategoria}
          </p>

          <button className="mt-6 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800">
            Comprar
          </button>
        </div>

      </div>
    </div>
  );
}