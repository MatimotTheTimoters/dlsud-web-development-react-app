import logo from './logo.svg';
import './App.css';
import NavbarComponent from './components/NavbarComponent';
import HeroComponent from './components/HeroComponent';
import BodyComponent from './components/BodyComponent';
import FooterComponent from './components/FooterComponent';

function App() {
  return (
    <div className='App'>
      <NavbarComponent />
      <HeroComponent />
      <BodyComponent />
      <FooterComponent />
    </div>
  );
}

export default App;
