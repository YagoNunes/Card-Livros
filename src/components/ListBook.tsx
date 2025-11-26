import styled from "styled-components";

import ItemBook from "./ItemBook";
import type { Book } from "../types/Book";



const ListContainer = styled.div`
  width: 100%;
  max-width: 500px;
  background: #ffffff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  h1 {
    font-size: 1.5rem;
    margin-bottom: 20px;
    text-align: center;
    color: #333;
  }
`;

const ListContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: #555;
  font-size: 1rem;
  min-height: 120px;
  border: 1px dashed #ccc;
  border-radius: 8px;
  padding: 16px;
  justify-content: center;
  align-items: center;
`;
interface ListBookProps {
  books: Book[];
  refresh: () => Promise<void>;
}

function ListBook({ books, refresh }: ListBookProps) {

  if (books.length === 0) {
    return (
      <ListContainer>
        <h1>Lista de Livros</h1>
        <ListContent>
          <p>Nenhum livro cadastrado...</p>
        </ListContent>
      </ListContainer>
      
    )
  }

  return (
    <ListContainer>
      <h1>Lista de Livros</h1>
      <ListContent>
        {books.map((b) => (
          <ItemBook 
            key={b._id} // Usando o _id como chave
            book={b}
            refresh={refresh}
          />
        ))}
      </ListContent>
    </ListContainer>
  )
}

export default ListBook;

