import Container from 'react-bootstrap/Container';

function Footer() {
return (
    <footer className="bg-dark text-white text-center py-4 mt-auto">
    <Container>
        <p>© 2025 ChileHoy - Todos los derechos reservados | 
        <a href="/politicas" className="text-white ms-2">Política de Privacidad</a>
        </p>
    </Container>
    </footer>
);
}

export default Footer;