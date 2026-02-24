import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link } from 'react-scroll';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About Us', to: 'about' },
        { name: 'Services', to: 'services' },
        { name: 'How It Works', to: 'how-it-works' },
        { name: 'Why Us', to: 'why-us' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 flex justify-between items-center">
                {/* Logo */}
                <div className="text-2xl font-bold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent cursor-pointer">
                    K2 Associates<span className="text-primary"> Prime</span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.to}
                            smooth={true}
                            duration={500}
                            className="text-sm font-medium text-gray-300 hover:text-white cursor-pointer transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="contact" smooth={true} duration={500}>
                        <button className="btn-primary flex items-center gap-2 py-2 px-5 text-sm">
                            <Phone size={16} /> Contact Us
                        </button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden absolute top-full left-0 w-full glass border-t border-white/10">
                    <div className="flex flex-col py-4 px-4 space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.to}
                                smooth={true}
                                duration={500}
                                onClick={() => setIsOpen(false)}
                                className="text-gray-300 hover:text-white hover:bg-white/5 p-3 rounded-lg cursor-pointer"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link to="contact" smooth={true} duration={500} onClick={() => setIsOpen(false)}>
                            <button className="btn-primary w-full flex justify-center items-center gap-2 mt-2">
                                <Phone size={18} /> Contact Us
                            </button>
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
