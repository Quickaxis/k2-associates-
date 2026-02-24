import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageCircle, CheckCheck } from 'lucide-react';

const testimonials = [
    {
        name: "Rahul Sharma",
        location: "Guwahati, Assam",
        text: "Thanks to K2 Associates Prime, we finally found our dream 3BHK flat without any of the usual broker hassles. Highly recommended!",
        rating: 5
    },
    {
        name: "Priya Borah",
        location: "Dibrugarh, Assam",
        text: "The sheer transparency in the paperwork and builder matching was outstanding. A big relief for first-time home buyers.",
        rating: 5
    }
];

const SocialProof = () => {
    return (
        <section id="reviews" className="section-padding relative">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="text-primary font-medium tracking-wider uppercase mb-2">Social Proof</div>
                <h2 className="heading-md">
                    Real Conversations. <span className="text-primary text-glow">Real Clients.</span>
                </h2>
                <p className="text-muted text-lg">
                    Don't just take our word for it. Here's what our satisfied customers have to say about their journey with us.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Testimonial Cards */}
                <div className="space-y-6">
                    {testimonials.map((test, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="glass p-8 rounded-3xl border border-white/10"
                        >
                            <div className="flex text-yellow-500 mb-4">
                                {[...Array(test.rating)].map((_, i) => (
                                    <Star key={i} size={18} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                                "{test.text}"
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                                    {test.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-white">{test.name}</h4>
                                    <p className="text-sm text-muted">{test.location}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* WhatsApp Mockup */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="glass rounded-3xl overflow-hidden border border-white/10 relative h-full min-h-[400px]"
                >
                    {/* Mockup Header */}
                    <div className="bg-[#075E54] p-4 flex items-center gap-3 relative z-10 shadow-md">
                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#075E54]">
                            <MessageCircle size={20} />
                        </div>
                        <div>
                            <div className="text-white font-semibold text-sm">K2 Associates Support</div>
                            <div className="text-white/80 text-xs">online</div>
                        </div>
                    </div>

                    {/* Chat Background */}
                    <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'url("https://w0.peakpx.com/wallpaper/818/148/HD-wallpaper-whatsapp-background-cool-dark-green-new-theme-whatsapp.jpg")', backgroundSize: 'cover' }}></div>

                    {/* Chat Bubbles */}
                    <div className="p-6 space-y-4 relative z-10 flex flex-col justify-end h-[calc(100%-72px)]">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="bg-[#202C33] text-white p-3 rounded-2xl rounded-tl-none max-w-[80%] shadow-sm self-start"
                        >
                            <p className="text-sm mb-1">Hello! I'm looking for a premium 3BHK in Dibrugarh. Can you help?</p>
                            <div className="text-[10px] text-gray-400 text-right">10:45 AM</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 1 }}
                            className="bg-[#005C4B] text-white p-3 rounded-2xl rounded-tr-none max-w-[80%] shadow-sm self-end"
                        >
                            <p className="text-sm mb-1">Absolutely! We have 3 verified builder projects matching that exact criteria. I'll share the portfolios right away.</p>
                            <div className="text-[10px] text-gray-300 text-right flex justify-end items-center gap-1">
                                10:48 AM <CheckCheck size={14} className="text-[#53bdeb]" />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 1.8 }}
                            className="bg-[#202C33] text-white p-3 rounded-2xl rounded-tl-none max-w-[80%] shadow-sm self-start"
                        >
                            <p className="text-sm mb-1">That was fast! Let's schedule a site visit for tomorrow.</p>
                            <div className="text-[10px] text-gray-400 text-right">10:52 AM</div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default SocialProof;
