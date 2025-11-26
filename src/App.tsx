import styled from "styled-components"
import Form from "./components/Form"
import ListBook from "./components/ListBook"
import { useEffect, useState } from "react";

import type { Book } from "./types/Book";
import { API_URL } from "./components/Form";

const DivContainer = styled.div`
  display: flex;
  gap: 20px;
  padding: 20px;

  /* Ocupa toda a largura */
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;

  /* Deixar os itens lado a lado em telas grandes */
  @media (min-width: 768px) {
    flex-direction: row;
  }

  /* Em telas menores, fica em coluna */
  @media (max-width: 767px) {
    flex-direction: column;
  }
`;



function App() {
  const [books, setBooks] = useState<Book[]>([]);

  // Buscar livros no CrudCrud
  const carregarLivros = async (): Promise<void> => {
    try {
      const resp = await fetch(API_URL);
      const data = await resp.json();
      setBooks(data);
    } catch (error) {
      console.error("Erro ao carregar livros:", error);
    }
  };

  useEffect(() => {
    async function carregar() {
      try {
        const resp = await fetch(API_URL);
        const data = await resp.json();
        setBooks(data);
      } catch (error) {
        console.error("Erro ao carregar livros:", error);
      }
    }

    carregar();
  }, []);

  return (
    <DivContainer>
      <Form refresh={carregarLivros} />
      <ListBook books={books} refresh={carregarLivros} />
    </DivContainer>
  );
}

export default App;
