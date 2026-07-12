import { useState, useEffect } from 'react';
import { type Book } from '../../types/types';
import axios from 'axios';

export default function Book() {
    const[book, setBook] = useState<Book[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadBook() {
            try {
                const response = await axios.get<Book[]>('http://127.0.0.1:8000/api/books/');

                setBook(response.data);

            } catch (err) {
                const message =
                err instanceof Error ? err.message : "Неизвестная ошибка";
                setError(message);
            } finally {
                setLoading(false);
            }
        }
        loadBook();
    }, []);

    if (loading) {
        return <p>Идет загрузка...</p>;
    }

    if (error) {
        return <p>Ошибка: {error}</p>;
    }

  return (
    <div>
      <h1>Список книг</h1>

      <ul>
        {book.map((b) => (
          <li key={b.id}>
            <p>{b.title}</p>
            <h2>Автор: {b.author}</h2>
            </li>
        ))}
      </ul>
    </div>
  );
}