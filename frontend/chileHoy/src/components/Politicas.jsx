import Container from 'react-bootstrap/Container';
import Alert from 'react-bootstrap/Alert';

export default function Politicas() {
return (
    <Container className="py-5">
    <h1 className="mb-4">Política de Privacidad y Uso de Cookies</h1>
    
    <Alert variant="info">
        Última actualización: 17 de noviembre de 2025
    </Alert>

    <div className="bg-light p-4 rounded">
        <h4>Uso de datos</h4>
        <p>ChileHoy no recolecta datos personales. Toda la información mostrada proviene de APIs públicas del Gobierno de Chile y servicios externos como mindicador.cl y gael.cloud.</p>

        <h4 className="mt-4">Cookies</h4>
        <p>Este sitio utiliza únicamente cookies técnicas necesarias para el funcionamiento de React Router. No se almacenan datos personales ni de navegación.</p>

        <h4 className="mt-4">Fuentes de datos</h4>
        <ul>
        <li>mindicador.cl - Indicadores económicos diarios</li>
        <li>api.gael.cloud - Datos climáticos nacionales</li>
        </ul>

        <h4 className="mt-4">Contacto</h4>
        <p>Para cualquier consulta sobre esta política, escríbenos a contacto@chilehoy.cl</p>
    </div>
    </Container>
);
}

