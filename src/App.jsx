import React from 'react';
import { Container, Nav, Navbar, Card, Button } from 'react-bootstrap';

export default function App() {
  return (
    <>
      <div className="App" style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 25%, #1a1a1a 50%, #0d0d0d 75%, #1a1a1a 100%)' }}>
        <Navbar expand="lg" className="mb-4" style={{ 
          background: 'linear-gradient(90deg, #0d0d0d, #1a1a1a, #2d2d2d)',
          boxShadow: '0 4px 20px rgba(220, 20, 60, 0.5)',
          borderBottom: '3px solid #dc143c'
        }}>
          <Container>
            <Navbar.Brand href="#home" style={{ 
              fontWeight: 'bold', 
              fontSize: '2rem',
              color: '#dc143c',
              textShadow: '0 0 10px rgba(220, 20, 60, 0.5), 2px 2px 4px rgba(0,0,0,0.8)',
              letterSpacing: '2px',
              fontFamily: 'Arial Black, sans-serif'
            }}>
              FITLIFE
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" style={{ borderColor: '#dc143c' }} />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home" style={{ color: '#ffffff', fontWeight: '600', fontSize: '1.1rem', marginRight: '1.5rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#dc143c'}
                  onMouseLeave={(e) => e.target.style.color = '#ffffff'}>Accueil</Nav.Link>
                <Nav.Link href="#programmes" style={{ color: '#ffffff', fontWeight: '600', fontSize: '1.1rem', marginRight: '1.5rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#dc143c'}
                  onMouseLeave={(e) => e.target.style.color = '#ffffff'}>Programmes</Nav.Link>
                <Nav.Link href="#contact" style={{ color: '#ffffff', fontWeight: '600', fontSize: '1.1rem', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => e.target.style.color = '#dc143c'}
                  onMouseLeave={(e) => e.target.style.color = '#ffffff'}>Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container>
          <header className="mb-5 text-center" style={{ 
            padding: '3rem 2rem',
            background: 'linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(45, 45, 45, 0.95) 100%)',
            borderRadius: '15px',
            boxShadow: '0 8px 32px rgba(220, 20, 60, 0.3), inset 0 0 50px rgba(0,0,0,0.5)',
            marginTop: '2rem',
            border: '2px solid #dc143c'
          }}>
            <h1 style={{ 
              background: 'linear-gradient(45deg, #dc143c, #ff4444, #ff6b6b)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: '3.5rem',
              fontWeight: 'bold',
              marginBottom: '1rem',
              letterSpacing: '2px',
              textShadow: '0 0 20px rgba(220, 20, 60, 0.3)',
              fontFamily: 'Arial Black, sans-serif'
            }}>
              TRANSFORMEZ VOTRE CORPS AVEC FITLIFE
            </h1>
            <h2 style={{ 
              color: '#ffffff',
              fontSize: '1.5rem',
              fontWeight: '600',
              marginBottom: '1rem',
              marginTop: '1rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
            }}>
              Des programmes adaptés à tous les niveaux, à votre rythme.
            </h2>
            <p style={{ 
              fontSize: '1.2rem', 
              color: '#cccccc',
              lineHeight: '1.8',
              maxWidth: '800px',
              margin: '0 auto',
              textShadow: '1px 1px 2px rgba(0,0,0,0.8)'
            }}>
              FitLife vous accompagne dans votre parcours sportif avec des entraînements efficaces, encadrés par des professionnels.
            </p>
          </header>

          <div className="d-flex justify-content-around flex-wrap gap-4">
            <Card style={{ 
              width: '18rem', 
              border: '2px solid #dc143c',
              borderRadius: '15px',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(220, 20, 60, 0.5), 0 0 20px rgba(220, 20, 60, 0.3)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(220, 20, 60, 0.7), 0 0 30px rgba(220, 20, 60, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(220, 20, 60, 0.5), 0 0 20px rgba(220, 20, 60, 0.3)';
            }}>
              <Card.Img variant="top" src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop" style={{ borderBottom: '2px solid #dc143c', height: '200px', objectFit: 'cover' }} />
              <Card.Body style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' }}>
                <Card.Title style={{ 
                  color: '#dc143c', 
                  fontWeight: 'bold',
                  fontSize: '1.6rem',
                  marginBottom: '1rem',
                  textShadow: '0 0 10px rgba(220, 20, 60, 0.5)',
                  letterSpacing: '1px'
                }}>
                  MUSCULATION
                </Card.Title>
                <Card.Text style={{ color: '#e0e0e0', lineHeight: '1.6', marginBottom: '1.5rem', textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
                  Programmes de renforcement musculaire pour gagner en force et en endurance.
                </Card.Text>
                <Button variant="danger" style={{ 
                  background: 'linear-gradient(45deg, #dc143c, #ff4444)',
                  border: 'none',
                  borderRadius: '25px',
                  padding: '0.6rem 1.8rem',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  width: '100%',
                  boxShadow: '0 4px 15px rgba(220, 20, 60, 0.4)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(220, 20, 60, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(220, 20, 60, 0.4)';
                }}>
                  Voir le programme
                </Button>
              </Card.Body>
            </Card>

            <Card style={{ 
              width: '18rem', 
              border: '2px solid #ff8c00',
              borderRadius: '15px',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(255, 140, 0, 0.5), 0 0 20px rgba(255, 140, 0, 0.3)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(255, 140, 0, 0.7), 0 0 30px rgba(255, 140, 0, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 140, 0, 0.5), 0 0 20px rgba(255, 140, 0, 0.3)';
            }}>
              <Card.Img variant="top" src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop" style={{ borderBottom: '2px solid #ff8c00', height: '200px', objectFit: 'cover' }} />
              <Card.Body style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' }}>
                <Card.Title style={{ 
                  color: '#ff8c00', 
                  fontWeight: 'bold',
                  fontSize: '1.6rem',
                  marginBottom: '1rem',
                  textShadow: '0 0 10px rgba(255, 140, 0, 0.5)',
                  letterSpacing: '1px'
                }}>
                  YOGA & BIEN-ÊTRE
                </Card.Title>
                <Card.Text style={{ color: '#e0e0e0', lineHeight: '1.6', marginBottom: '1.5rem', textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
                  Améliorez votre souplesse et réduisez le stress grâce à nos séances guidées.
                </Card.Text>
                <Button variant="warning" style={{ 
                  background: 'linear-gradient(45deg, #ff8c00, #ffa500)',
                  border: 'none',
                  borderRadius: '25px',
                  padding: '0.6rem 1.8rem',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  width: '100%',
                  color: 'white',
                  boxShadow: '0 4px 15px rgba(255, 140, 0, 0.4)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(255, 140, 0, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(255, 140, 0, 0.4)';
                }}>
                  Découvrir
                </Button>
              </Card.Body>
            </Card>

            <Card style={{ 
              width: '18rem', 
              border: '2px solid #00ced1',
              borderRadius: '15px',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0, 206, 209, 0.5), 0 0 20px rgba(0, 206, 209, 0.3)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 206, 209, 0.7), 0 0 30px rgba(0, 206, 209, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 206, 209, 0.5), 0 0 20px rgba(0, 206, 209, 0.3)';
            }}>
              <Card.Img variant="top" src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=400&fit=crop" style={{ borderBottom: '2px solid #00ced1', height: '200px', objectFit: 'cover' }} />
              <Card.Body style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' }}>
                <Card.Title style={{ 
                  color: '#00ced1', 
                  fontWeight: 'bold',
                  fontSize: '1.6rem',
                  marginBottom: '1rem',
                  textShadow: '0 0 10px rgba(0, 206, 209, 0.5)',
                  letterSpacing: '1px'
                }}>
                  CARDIO TRAINING
                </Card.Title>
                <Card.Text style={{ color: '#e0e0e0', lineHeight: '1.6', marginBottom: '1.5rem', textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
                  Brûlez des calories et améliorez votre condition physique avec nos entraînements cardio.
                </Card.Text>
                <Button variant="info" style={{ 
                  background: 'linear-gradient(45deg, #00ced1, #20b2aa)',
                  border: 'none',
                  borderRadius: '25px',
                  padding: '0.6rem 1.8rem',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  width: '100%',
                  color: 'white',
                  boxShadow: '0 4px 15px rgba(0, 206, 209, 0.4)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(0, 206, 209, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(0, 206, 209, 0.4)';
                }}>
                  Commencer
                </Button>
              </Card.Body>
            </Card>
          </div>
        </Container>
      </div>
    </>
  );
}
