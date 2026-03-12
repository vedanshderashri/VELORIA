import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TextBanner from './components/TextBanner';
import Crafted from './components/Crafted';
import Categories from './components/Categories';
import Featured from './components/Featured';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <TextBanner />
      <Crafted />
      <Categories />
      <Featured />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
