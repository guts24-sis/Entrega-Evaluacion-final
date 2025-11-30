import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

function Home() {
return (
    <div className="bg-primary text-white py-5">
    <Container className="text-center py-5">
        <h1 className="display-3 fw-bold">ChileHoy</h1>
        <p className="lead fs-3">Toda la información económica y climática de Chile en un solo lugar</p>
        <Button as={Link} to="/indicadores" variant="light" size="lg" className="mt-4">
        Ver Indicadores
        </Button>
    </Container>
    </div>
);
}

export default Home;