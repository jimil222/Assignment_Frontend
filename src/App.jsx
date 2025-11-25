import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx';
import './App.css'
import Footer from './components/Footer.jsx';


function App() {
  return (
      <>
      <div className="min-h-screen w-full bg-white">
      <Navbar/>
      <Home/>
      <Footer/>
      </div>
      </>

  );
}

export default App;
