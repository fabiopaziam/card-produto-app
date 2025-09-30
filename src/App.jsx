import React, { useState } from "react";
import CardProduto from "./components/CardProduto";
import "./App.css"; // import do CSS

function App() {
  const [carrinho, setCarrinho] = useState({});

  const handleAdicionar = (id) => {
    setCarrinho((prev) => ({
      ...prev,
      [id]: !prev[id], // alterna o estado do produto
    }));
  };

  const produtos = [
    { id: 1, nome: "Notebook Gamer", preco: "4.500,00" },
    { id: 2, nome: "Mouse Gamer RGB", preco: "150,00" },
    { id: 3, nome: "Teclado Mecânico", preco: "350,00" },
    { id: 4, nome: "Monitor 144Hz", preco: "1.200,00" },
  ];

  return (
    <div className="container">
      <h1 className="titulo">Loja do Fabio Paziam</h1>
      <div className="grid">
        {produtos.map((produto) => (
          <CardProduto
            key={produto.id}
            nome={produto.nome}
            preco={produto.preco}
            adicionado={!!carrinho[produto.id]}
            onAdicionar={() => handleAdicionar(produto.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;



