import { useState, useEffect } from 'react';
import About from './components/About';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Gallery from './components/Gallery';
import Story from './components/Story';
import Features from './components/Features';
import Booking from './components/Booking';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { FaArrowUp } from 'react-icons/fa';

function App() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [theme, setTheme] = useState('light');
    const [showBackToTop, setShowBackToTop] = useState(false);

    // Scroll Progress Bar
    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / totalHeight) * 100;
            setScrollProgress(progress);
            setShowBackToTop(window.scrollY > 300); // Show button after scrolling 300px
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Theme Toggle
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    // Back to Top
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <main className={`relative min-h-screen w-screen overflow-x-hidden ${theme === 'light' ? 'bg-blue-200' : 'bg-gray-900 text-white'} transition-colors duration-300`}>
            {/* Scroll Progress Bar */}
            <div
                className="fixed top-0 left-0 h-1 bg-violet-300 z-50"
                style={{ width: `${scrollProgress}%` }}
            ></div>

            {/* Theme Toggle Button */}
            <button
                onClick={toggleTheme}
                className="fixed top-4 right-4 p-2 rounded-full bg-blue-300 text-blue-200 hover:bg-violet-300 z-50"
                aria-label="Toggle theme"
            >
                {theme === 'light' ? '🌙' : '☀️'}
            </button>

            {/* Back to Top Button */}
            {showBackToTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-4 right-4 p-3 rounded-full bg-blue-300 text-blue-200 hover:bg-violet-300 z-50"
                    aria-label="Back to top"
                >
                    <FaArrowUp />
                </button>
            )}

            <Navbar />
            <Hero />
            <About />
            <Gallery />
            <Story />
            <Features />
            <Booking />
            <Reviews />
            <Contact />
            <Footer />
        </main>
    );
}

export default App;