import { useParams } from "react-router"
import { books } from "../books"
import { Link } from "react-router";

export default function BookPage() {
    const { id } = useParams();
    const book = books.find(b => b.id === Number(id));
    if (!book) return <h1>Книга не найдена</h1>;

    return (
        <section>
            <div>
                <h1>Книга №{book.id}</h1>
                <h2>{book.title}</h2>
                <p>{book.author}</p>
                <Link to={'/books'}>Все книги</Link>
            </div>
        </section>
    )
}