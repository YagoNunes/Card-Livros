
export interface Book {
  _id?: string;
  nome: string;          // título do livro
  autor: string;
  status: "lido" | "nao-lido";  // controle de status
}