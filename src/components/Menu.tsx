import { NavLink } from "react-router";
import CurrentAddress from "./CurrentAddress";

export default function Menu() {
    return (
        <nav>
            <NavLink to={"/"} className={"navLink"}>Главная</NavLink>
            <NavLink to={"/books"} className={"navLink"}>Книги</NavLink>
            <NavLink to={"/about"} className={"navLink"}>О библиотеке</NavLink>
            <CurrentAddress />
        </nav>
    )
}