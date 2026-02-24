import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MessageCircle } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-background/80 z-10" />
                <img
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                    alt="Luxury Apartment Interior"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto space-y-6"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-block py-1 px-4 rounded-full glass border border-primary/30 text-primary text-sm font-medium mb-4"
                    >
                        Premium Real Estate Across Assam
                    </motion.div>

                    <h1 className="heading-lg text-glow">
                        Find Your Perfect Home Across <span className="text-primary">Assam</span>
                    </h1>

                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
                        Trusted real estate consultants connecting buyers with verified builders across Assam.
                    </p>

                    {/* Animated Stats */}
                    <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto py-6 border-y border-white/10 mb-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                            className="text-center"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-primary mb-1">100+</div>
                            <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider">Consultations</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                            className="text-center border-x border-white/10"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-[#25D366] mb-1">25+</div>
                            <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider">Builder Partners</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.0, duration: 0.5 }}
                            className="text-center"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-purple-400 mb-1">3+</div>
                            <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider">Cities Covered</div>
                        </motion.div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="contact" smooth={true} duration={500}>
                            <button className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
                                <Calendar size={20} />
                                Book Site Visit
                            </button>
                        </Link>

                        <a
                            href="https://wa.me/919864012017?text=Hello%20K2%20Associates%20Prime,%20I'm%20interested%20in%20properties."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline w-full sm:w-auto flex items-center justify-center gap-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white hover:border-[#25D366]"
                        >
                            <MessageCircle size={20} />
                            WhatsApp Now
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Decorative gradient blur */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
        </section>
    );
};

export default Hero;
