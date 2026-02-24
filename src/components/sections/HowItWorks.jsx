import React from 'react';
import { motion } from 'framer-motion';
import { Home, MapPin, Phone, FileText, Handshake } from 'lucide-react';

const steps = [
    {
        title: "1. Understand Your Needs",
        description: "We start by listening to your exact requirements, budget, and lifestyle preferences.",
        icon: <Home size={32} className="text-primary" />,
        delay: 0.2
    },
    {
        title: "2. Verified Builder Matching",
        description: "We match you with trusted builders and certified projects that fit your criteria perfectly.",
        icon: <Handshake size={32} className="text-[#25D366]" />,
        delay: 0.4
    },
    {
        title: "3. Site Visits & Shortlisting",
        description: "We organize seamless property tours to help you compare and choose the best home.",
        icon: <MapPin size={32} className="text-purple-400" />,
        delay: 0.6
    },
    {
        title: "4. Documentation Support",
        description: "Our experts handle all legal verifications and paperwork for a smooth registration.",
        icon: <FileText size={32} className="text-orange-400" />,
        delay: 0.8
    }
];

const FloatingIcon = ({ icon, className, animate }) => (
    <motion.div
        animate={animate}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className={`absolute hidden md:flex items-center justify-center w-16 h-16 rounded-2xl glass border border-white/10 z-0 opacity-50 ${className}`}
    >
        {icon}
    </motion.div>
);

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="section-padding relative overflow-hidden">
            {/* Floating Animated Icons Background */}
            <FloatingIcon
                icon={<Home size={28} className="text-primary" />}
                className="top-20 left-[10%]"
                animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
            />
            <FloatingIcon
                icon={<MapPin size={28} className="text-purple-400" />}
                className="bottom-40 right-[15%]"
                animate={{ y: [0, 30, 0], rotate: [0, -15, 10, 0] }}
            />
            <FloatingIcon
                icon={<Phone size={28} className="text-[#25D366]" />}
                className="top-40 right-[5%]"
                animate={{ x: [0, -20, 0], y: [0, 15, 0] }}
            />
            <FloatingIcon
                icon={<Handshake size={28} className="text-blue-300" />}
                className="bottom-20 left-[20%]"
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            />

            <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
                <div className="text-primary font-medium tracking-wider uppercase mb-2">The Process</div>
                <h2 className="heading-md">
                    How K2 Associates Prime Helps You <span className="text-primary text-glow">Buy Smarter</span>
                </h2>
                <p className="text-muted text-lg">
                    A transparent, step-by-step approach to finding and securing your dream property in Assam.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {steps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: step.delay, duration: 0.6 }}
                        className="glass p-8 rounded-3xl border border-white/10 hover:border-primary/50 hover:bg-white/5 transition-all duration-300 group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/20 transition-colors duration-500" />

                        <div className="w-16 h-16 rounded-2xl bg-background/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                            {step.icon}
                        </div>

                        <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                        <p className="text-gray-400 leading-relaxed text-sm">
                            {step.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;
