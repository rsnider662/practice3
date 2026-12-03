import { books } from "../books"
import { Link, useSearchParams } from "react-router"

export default function BooksPage() {
    const [params, setParams] = useSearchParams();
    const q = params.get("q") ?? "";
    const found = books.filter(b =>
        b.title.toLowerCase().includes(q.toLowerCase())
    );
    function change(value: any) {
        setParams(value ? { q: value } : {}, { replace: true });
    }

    return (
        <section>
            <label>Поиск <input value={q} onChange={e => change(e.target.value)} /></label>
            <button onClick={() => change("")}>Очистить</button>
            <ul>
                {found.map(b =>
                    <li key={b.id}>
                        <Link to={`/books/${b.id}`}>{b.title}</Link>
                    </li>
                )}
            </ul>
            { found.length === 0 && <p>Ничего не найдено</p>}
            {/* <h1>Книги</h1>
            <ul>
                {books.map(book => (
                    <li key={book.id}>
                        <Link to={`../books/${book.id}`}>{book.title}{book.author}</Link>
                    </li>
                ))}
            </ul> */}
        </section>
    )
}