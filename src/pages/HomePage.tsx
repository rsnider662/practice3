import { useState } from "react"
import { useNavigate } from "react-router";
import { books } from "../books";
import { Link } from "react-router";

export default function HomeLibPage () {
    const [id, setId] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    function open() {
        const book = books.find(b => b.id === Number(id));
        if (!book) return setError("Книга не найдена");
        navigate(`/books/${id}`);
    }

    return (
        <section>
            <h1>Главная библиотеки</h1>
            <label >Номер книги <input value={id} onChange={e => setId(e.target.value)} /></label>
            <button onClick={open}>Открыть</button>
            <p role="status">{error}</p>
            {/* <button onClick={() => navigate(-1)}>Назад</button> */}
            <Link to={"/"}>Вернуться</Link>
        </section>
    )
}