import React from 'react';
import '../footer.css';

function Footer() {
    return (
        <footer className='footer'>
            <p>&copy; {new Date().getFullYear()} BIT34 - Sta. Ana</p>
        </footer>
    );
}

export default Footer;