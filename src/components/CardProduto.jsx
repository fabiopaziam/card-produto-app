import React from "react";
import styled from "styled-components";

const Card = styled.div`
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  width: 250px;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  margin: 20px;
  background-color: #fff;
`;

const NomeProduto = styled.h2`
  font-size: 1.2rem;
  margin-bottom: 8px;
  color: #333;
`;

const Preco = styled.p`
  font-size: 1rem;
  margin-bottom: 12px;
  color: #666;
`;

const BotaoAdicionar = styled.button`
  background-color: ${(props) => (props.$adicionado ? "#198754" : "#6c757d")};
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    opacity: 0.9;
  }
`;

const CardProduto = ({ nome, preco, adicionado, onAdicionar }) => {
  return (
    <Card>
      <NomeProduto>{nome}</NomeProduto>
      <Preco>R$ {preco}</Preco>
      {/* Aqui usamos $adicionado no styled */}
      <BotaoAdicionar $adicionado={adicionado} onClick={onAdicionar}>
        {adicionado ? "Adicionado!" : "Adicionar ao carrinho"}
      </BotaoAdicionar>
    </Card>
  );
};

export default CardProduto;


