import { Outlet } from "react-router";
import NavBar from "../components/Navbar";

export default function MainLayout(){
    return (
        <>
            <NavBar />
            <main>
                <Outlet />
            </main>
        </>
    )
};