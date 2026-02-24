import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Building2, UserCheck } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="section-padding relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left Image Side */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="aspect-[4/5] rounded-3xl overflow-hidden glass p-2 border border-white/5">
                        <img
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Premium Living"
                            className="w-full h-full object-cover rounded-2xl"
                        />
                    </div>
                    {/* Floating Stats Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="absolute -bottom-8 -right-8 glass p-6 rounded-2xl border border-white/10 max-w-[200px]"
                    >
                        <div className="text-4xl font-bold text-primary mb-2">100+</div>
                        <div className="text-sm text-gray-300">Verified Properties in Dibrugarh</div>
                    </motion.div>
                </motion.div>

                {/* Right Content Side */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <div>
                        <div className="text-primary font-medium tracking-wider uppercase mb-2">About Us</div>
                        <h2 className="heading-md">
                            Your Trusted Partner in the <span className="text-primary text-glow">Real Estate</span> Journey
                        </h2>
                    </div>

                    <p className="text-gray-300 leading-relaxed text-lg">
                        K2 Associates Prime is a Dibrugarh-based real estate consultancy helping clients buy premium flats, apartments, and residential projects from trusted builders. We focus on transparency, verified properties, and personalized support.
                    </p>

                    <div className="space-y-6 pt-4">
                        <div className="flex gap-4">
                            <div className="shrink-0 w-12 h-12 rounded-full glass flex items-center justify-center text-primary">
                                <ShieldCheck size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-semibold mb-1">Transparency First</h4>
                                <p className="text-muted">No hidden costs. Clear, upfront information on all our listed properties.</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="shrink-0 w-12 h-12 rounded-full glass flex items-center justify-center text-primary">
                                <Building2 size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-semibold mb-1">Verified Properties</h4>
                                <p className="text-muted">Every property is thoroughly vetted for legal and structural compliance.</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="shrink-0 w-12 h-12 rounded-full glass flex items-center justify-center text-primary">
                                <UserCheck size={24} />
                            </div>
                            <div>
                                <h4 className="text-xl font-semibold mb-1">Personalized Support</h4>
                                <p className="text-muted">From site visits to registration, we guide you every step of the way.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Background glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10" />
        </section>
    );
};

export default About;
