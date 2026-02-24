import React from 'react';
import { motion } from 'framer-motion';
import { Home, Handshake, Map, Users, Scale } from 'lucide-react';

const servicesList = [
    {
        icon: <Home size={32} />,
        title: "Property Buying Assistance",
        description: "Expert guidance in finding and buying the perfect flat or apartment that suits your lifestyle."
    },
    {
        icon: <Handshake size={32} />,
        title: "Builder Tie-ups",
        description: "Direct connections with verified, premium builders in Dibrugarh for exclusive residential projects."
    },
    {
        icon: <Map size={32} />,
        title: "Site Visit Booking",
        description: "Hassle-free scheduling for property viewings with our dedicated local representatives."
    },
    {
        icon: <Users size={32} />,
        title: "Home Consultation",
        description: "Detailed 1-on-1 sessions to understand your requirements and match you with ideal homes."
    },
    {
        icon: <Scale size={32} />,
        title: "Legal Guidance Support",
        description: "Comprehensive assistance with documentation and legal verification for absolute peace of mind."
    }
];

const Services = () => {
    return (
        <section id="services" className="section-padding relative">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="text-primary font-medium tracking-wider uppercase mb-2">Our Offerings</div>
                <h2 className="heading-md">
                    Comprehensive Real Estate <span className="text-primary text-glow">Services</span>
                </h2>
                <p className="text-muted text-lg">
                    We provide end-to-end real estate solutions to make your property buying journey smooth, secure, and satisfying.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {servicesList.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className={`glass p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-colors group ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''
                            }`}
                    >
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                            {service.icon}
                        </div>
                        <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                        <p className="text-muted leading-relaxed">
                            {service.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Services;
