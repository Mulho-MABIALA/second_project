import './App.css';
import { Container, Row, Col, Card } from 'react-bootstrap';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image';

// Variable pour le prénom
const firstName = "Mulho - Ibrahim";

function App() {
  return (
    <div className="App">
      <Container className="container-wrapper">
        <Row className="justify-content-center align-items-center min-vh-100">
          <Col xs={12} sm={10} md={8} lg={6}>
            <Card className="product-card">
              <Card.Body className="card-body-custom">
                <div className="image-wrapper">
                  <Image />
                </div>
                <div className="content-wrapper">
                  <Name />
                  <Price />
                  <Description />
                </div>
              </Card.Body>
            </Card>

            <div className="greeting-container">
              {firstName ? (
                <>
                  <h2 className="greeting-hello">Bonjour, {firstName}!</h2>
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop"
                    alt="Bienvenue"
                    className="greeting-img"
                  />
                </>
              ) : (
                <h2 className="greeting-hello">Bonjour, tout le monde!</h2>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
