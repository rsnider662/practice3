import { Outlet } from "react-router";
import Menu from "./Menu";

export function Layout() {
    return <>
        <Menu />
        <main><Outlet /></main>
        <footer>footer</footer>
    </>
}