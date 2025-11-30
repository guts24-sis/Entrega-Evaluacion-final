import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

export default function Contacto() {
return (
    <Container className="py-5">
    <div className="row justify-content-center">
        <div className="col-lg-8">
        <h1 className="text-center mb-5">Contacto</h1>
        
        <Card className="shadow">
            <Card.Body className="p-5">
            <Form>
                <Form.Group className="mb-3">
                <Form.Label>Nombre completo</Form.Label>
                <Form.Control type="text" placeholder="Juan Pérez" required />
                </Form.Group>

                <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="juan@ejemplo.cl" required />
                </Form.Group>

                <Form.Group className="mb-3">
                <Form.Label>Asunto</Form.Label>
                <Form.Control type="text" placeholder="Consulta sobre indicadores" />
                </Form.Group>

                <Form.Group className="mb-4">
                <Form.Label>Mensaje</Form.Label>
                <Form.Control as="textarea" rows={5} placeholder="Escribe tu mensaje aquí..." required />
                </Form.Group>

                <div className="text-center">
                <Button variant="primary" size="lg" type="submit">
                    Enviar mensaje
                </Button>
                </div>
            </Form>
            </Card.Body>
        </Card>

        <div className="text-center mt-4 text-muted">
            <p>También puedes escribirnos a: contacto@chilehoy.cl</p>
        </div>
        </div>
    </div>
    </Container>
);
}