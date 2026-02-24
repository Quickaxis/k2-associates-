import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const reasons = [
    "Trusted Local Experts across Assam",
    "Verified Builders & Certified Projects",
    "100% Transparent Financial Deals",
    "End-to-End Home Buying Support",
    "Fast WhatsApp Response & Consultations"
];

const WhyUs = () => {
    return (
        <section id="why-us" className="section-padding relative">
            <div className="glass rounded-3xl p-8 md:p-16 border border-white/10 overflow-hidden relative">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="text-primary font-medium tracking-wider uppercase mb-2">Our Reputation</div>
                        <h2 className="heading-md mb-6">
                            Why Families Trust <span className="text-primary text-glow">K2 Associates Prime</span>
                        </h2>
                        <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                            We understand that buying a home involves your life's savings and dreams. Our commitment to integrity and stringent quality checks ensures your family finds the perfect, hassle-free property.
                        </p>

                        <ul className="space-y-4">
                            {reasons.map((reason, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + index * 0.1 }}
                                    className="flex items-center gap-3 text-lg"
                                >
                                    <CheckCircle2 className="text-primary shrink-0" size={24} />
                                    <span className="text-white font-medium">{reason}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[400px] rounded-2xl overflow-hidden border border-white/10"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Happy Family at Home"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                        <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-xl border border-white/10">
                            <p className="text-sm text-gray-200 font-mediumitalic">"They made finding our forever home so incredibly easy and safe."</p>
                        </div>
                    </motion.div>
                </div>

                {/* Decorative blobs */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] pointer-events-none" />
            </div>
        </section>
    );
};

export default WhyUs;
