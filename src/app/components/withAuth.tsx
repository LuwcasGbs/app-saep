'use client';
import { useEffect, useState, type ComponentType } from "react";

import { useRouter, usePathname } from "next/navigation";
import Swal from "sweetalert2";

export function withAuth<P extends object>(Component: ComponentType<P>) {
    return function AuthentificatedComponent(props: P) {
        const router = useRouter();

        const pathName = usePathname();
        const [isLoggedIn, setIsLoggedIn] = useState(false);

        useEffect(() => {
            if (localStorage.getItem('logged') === 'true') {
                setIsLoggedIn(true);
            }
            else {

                if(pathName !== '/') {
                    Swal.fire('Atenção', 'Você precisa estar logado', 'warning')
                    .then(() => router.push('/'));
                }
            }
        },[router, pathName]);

        if (!isLoggedIn) {
            return null;
        }

        return <Component {...props} />;
    }
}