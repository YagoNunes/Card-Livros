import React, { useState } from "react";
import styled from "styled-components";


const FormContainer = styled.div`
  width: 100%;
  max-width: 500px;
  background: #ffffff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);

  h1 {
    font-size: 1.5rem;
    margin-bottom: 20px;
    text-align: center;
    color: #333;
  }
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Input = styled.input`
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
  transition: border 0.2s ease;

  &:focus {
    outline: none;
    border-color: #4c6ef5;
  }
`;

const Select = styled.select`
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
  background: white;

  &:focus {
    outline: none;
    border-color: #4c6ef5;
  }
`;

const Button = styled.button`
  padding: 12px 16px;
  border: none;
  border-radius: 8px;
  background: #4c6ef5;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #3b5bdb;
  }
`;


export const API_URL = "https://crudcrud.com/api/3f1fbf9d8e0d421880976f808d8585d4/livros"

function Form({ refresh }: { refresh: () => Promise<void> }) {
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newBook = {
      nome: titulo,
      autor: autor,
      status: status,
    };

    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newBook),
    });

    // limpar inputs
    setTitulo("");
    setAutor("");
    setStatus("");
    await refresh()

    // atualizar lista de livros no App
    await refresh();

    console.log("Enviado", newBook);
  };

  return (
    <FormContainer>
      <h1>Catálogo de Livros</h1>

      <StyledForm onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Título do Livro"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />

        <Input
          type="text"
          placeholder="Autor"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
        />

        <Select
          id="status"
          name="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="" disabled>Status</option>
          <option value="nao-lido">Não lido</option>
          <option value="lido">Lido</option>
        </Select>

        <Button type="submit">Adicionar</Button>
      </StyledForm>
    </FormContainer>
  );
}

export default Form;
