import React from 'react';
import { Instagram, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="glass border-t border-white/10 pt-16 mt-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 grid grid-cols-1 md:grid-cols-3 gap-12 pb-12">
                {/* Company Info */}
                <div className="space-y-4">
                    <div className="text-2xl font-bold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">
                        K2 Associates<span className="text-primary"> Prime</span>
                    </div>
                    <p className="text-muted text-sm leading-relaxed max-w-sm">
                        Trusted real estate consultants connecting buyers with verified builders across Assam.
                    </p>
                    <div className="flex space-x-4 pt-2">
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors text-white">
                            <Instagram size={20} />
                        </a>
                        <a href="https://wa.me/919864012017" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#25D366] transition-colors text-white">
                            <MessageCircle size={20} />
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Quick Links</h3>
                    <ul className="space-y-2 text-muted text-sm">
                        <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
                        <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                        <li><a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a></li>
                        <li><a href="#reviews" className="hover:text-primary transition-colors">Reviews</a></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Contact Info</h3>
                    <ul className="space-y-3 text-muted text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                            <span>West Milan Nagar, Near Assam Gramin Vikash Bank, Dibrugarh, Assam</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={18} className="text-primary shrink-0" />
                            <span>+91 9864012017 / +91 9867867555</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={18} className="text-primary shrink-0" />
                            <span>k2associatesofficial@gmail.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/5 py-6 text-center text-sm text-muted">
                <p>&copy; {new Date().getFullYear()} K2 Associates Prime. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
