'use client'
import NavBar from '@/app/components/Navbar';
import FormularioProduto from '@/app/components/FormularioProduto';
import { withAuth } from '@/app/components/withAuth';

function PaginaEdicao({ params }: { params: { id: string } }) {
    //O formulario vai saber que está em modo "edição"
    return (
        <section className='h-screen'>
            <NavBar texto={ "Edição de Podruto" } />
            <FormularioProduto id={params.id} />
        </section>
    );
}

export default withAuth(PaginaEdicao);