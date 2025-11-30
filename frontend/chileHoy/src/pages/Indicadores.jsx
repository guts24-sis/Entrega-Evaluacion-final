import { useState } from 'react';
import { Container } from 'react-bootstrap';
import MiApi from '../components/miApi';
import Buscador from '../components/Buscador';

const Indicadores = () => {
const [search, setSearch] = useState('');
const [sort, setSort] = useState('');

return (
    <Container className="py-5">
    <h1 className="text-center mb-4 display-4">Indicadores de Chile Hoy</h1>
    <Buscador setSearch={setSearch} setSort={setSort} />
    <MiApi search={search} sortType={sort} />
    </Container>
);
};

export default Indicadores;