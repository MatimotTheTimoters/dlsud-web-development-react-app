import React from 'react';
import './footer.css';

function FooterComponent() {
    return (
        <footer className='footer'>
            <p>&copy; {new Date().getFullYear()} BIT34 - Sta. Ana</p>
        </footer>
    );
}

export default FooterComponent;