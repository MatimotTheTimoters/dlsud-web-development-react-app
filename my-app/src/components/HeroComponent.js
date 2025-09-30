import React from 'react';
import { Container, Button } from 'react-bootstrap';
import backgroundImage from '../assets/hero-img.jpg'

function HeroComponent() {
    return (
        <Container
            fluid
            className='text-center py-5'
            style={{
                backgroundImage: 'url(${backgroundImage})',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                color: 'white',
                minHeight: '400px'
            }}
        >
            <h1>ESPORTS PH</h1>
            <p>Website about Dota 2 PH</p>
            <Button variant='primary' size='lg'>Learn More</Button>
        </Container>
    );
}

export default HeroComponent;