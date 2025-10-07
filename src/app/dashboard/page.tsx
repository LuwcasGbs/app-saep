'use client';

import { useEffect, useState } from "react";
import NavBar from "../components/Navbar";
import { withAuth } from "../components/withAuth";

function Dashboard() {
    const [userName, setUserName] = useState('');

    useEffect(() => {
        const name = localStorage.getItem('userName');
        if(name) {
            setUserName(name);
        }
    }, []);

    return (
        <>
        <NavBar texto ='Dashboard' />
        <section>
            {userName && <h1 className="text-4xl font-bold m-6 text-center text-gray-300"> Seja Bene-Vindo, {userName}!</h1>}
        </section>
        </>
    )
}

//Protege a página do Dashboard com o HDC de autentificação
export default withAuth(Dashboard);