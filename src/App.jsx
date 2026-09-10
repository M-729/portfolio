import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import CvPrompt from './components/CvPrompt.jsx';
import Home from './pages/Home.jsx';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }, []);

  return (
    <>
      <Home />
      <CvPrompt />
    </>
  );
}
