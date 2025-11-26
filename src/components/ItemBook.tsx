
import type { Book } from "../types/Book"
import styled from "styled-components";
import { API_URL } from "./Form";

const Card = styled.li`
  list-style: none;
  background: #ffffff;
  padding: 16px 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  margin-bottom: 16px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 18px rgba(0,0,0,0.12);
  }
`;

const Title = styled.h3`
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0;
`;

const Author = styled.p`
  margin: 6px 0 10px;
  color: #555;
  font-size: 0.95rem;
`;

const Status = styled.span<{ $status: string }>`
  padding: 4px 10px;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  color: white;

  background: ${({ $status }) => ($status === "lido" ? "#22c55e" : "#ef4444")};
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  gap: 0.75rem; /* espaçamento entre os botões */
  margin-top: 1rem;
`;

export const ActionButton = styled.button`
  padding: 0.55rem 1.1rem;
  border-radius: 10px;
  border: none;
  background: #e5e7eb; /* cinza leve */
  color: #111827; 
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    background: #d1d5db; /* hover clean */
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const DeleteButton = styled.button`
  padding: 0.55rem 1.1rem;
  border-radius: 10px;
  border: none;
  background: #ef4444; /* vermelho clean */
  color: white;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    background: #dc2626;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

interface ItemBookProps {
    book: Book;
    refresh: () => Promise<void>;
}

function ItemBook({ book , refresh }: ItemBookProps) {
  async function toggleStatus() {
    const novoStatus = book.status === "lido" ? "nao-lido" : "lido";

    await fetch(`${API_URL}/${book._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: book.nome,
        autor: book.autor,
        status: novoStatus
      })
    });

    refresh(); // atualiza lista
  }
   async function deleteBook() {
    await fetch(`${API_URL}/${book._id}`, {
      method: "DELETE"
    });

    refresh(); // atualiza lista
  }

  return (
    <Card>
      <Title>{book.nome}</Title>
      <Author>Autor: {book.autor}</Author>

      <Status $status={book.status}>
        {book.status === "lido" ? "Lido" : "Não Lido"}
      </Status>

      <ButtonsWrapper>
        <ActionButton onClick={toggleStatus}>Alterar Status</ActionButton>
        <DeleteButton onClick={deleteBook}>Excluir</DeleteButton>
      </ButtonsWrapper>
      
    </Card>
  );
}

export default ItemBook