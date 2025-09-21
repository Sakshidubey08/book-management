import axios from "axios";

const API_BASE = "http://localhost:4000";

const client = axios.create({ baseURL: API_BASE });

export const getBooks = async () => {
  const res = await client.get("/books");
  return res.data;
};

export const addBook = async (book) => {
  const res = await client.post("/books", book);
  return res.data;
};

export const updateBook = async (id, book) => {
  const res = await client.put(`/books/${id}`, book); // JSON Server uses "id"
  return res.data;
};

export const deleteBook = async (id) => {
  const res = await client.delete(`/books/${id}`);
  return res.data;
};
