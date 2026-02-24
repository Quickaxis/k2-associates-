import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        type: '2BHK',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const text = `Hello K2 Associates Prime, I want to book a consultation.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Property Type:* ${formData.type}%0A*Message:* ${formData.message}`;
        window.open(`https://wa.me/919864012017?text=${text}`, '_blank');
    };

    return (
        <section id="contact" className="section-padding relative">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="heading-md">
                    Get in <span className="text-primary text-glow">Touch</span>
                </h2>
                <p className="text-muted text-lg">
                    Ready to find your dream home? Contact us today for a free consultation.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass p-8 md:p-10 rounded-3xl border border-white/10"
                >
                    <h3 className="text-2xl font-bold mb-6 text-white">Book Consultation</h3>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                placeholder="+91 98765 43210"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Property Type</label>
                            <select
                                name="type"
                                onChange={handleChange}
                                className="w-full bg-[#111928] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                            >
                                <option value="1BHK">1 BHK Apartment</option>
                                <option value="2BHK">2 BHK Apartment</option>
                                <option value="3BHK">3 BHK Apartment</option>
                                <option value="4BHK">4 BHK Apartment / Penthouse</option>
                                <option value="Commercial">Commercial Property</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                            <textarea
                                name="message"
                                rows="4"
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                                placeholder="Tell us about your requirements..."
                            ></textarea>
                        </div>

                        <button type="submit" className="w-full btn-primary bg-[#25D366] hover:bg-[#1fae52] shadow-[#25D366]/30 py-4 text-lg">
                            Submit & WhatsApp
                        </button>
                    </form>
                </motion.div>

                {/* Contact Info & Map */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8"
                >
                    <div className="glass p-8 rounded-3xl border border-white/10 space-y-6">
                        <h3 className="text-2xl font-bold text-white mb-2">Contact Information</h3>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg text-white">Our Office</h4>
                                <p className="text-muted">West Milan Nagar, Near Assam Gramin Vikash Bank, Dibrugarh, Assam</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg text-white">Phone</h4>
                                <p className="text-muted">+91 98640 12017</p>
                                <p className="text-muted">+91 98678 67555</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-lg text-white">Email</h4>
                                <p className="text-muted">k2associatesofficial@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <a href="tel:+919864012017" className="flex-1 btn-outline flex items-center justify-center gap-2 py-3 text-sm border-white/20 hover:border-primary">
                                <Phone size={18} /> Call Now
                            </a>
                            <a href="https://wa.me/919864012017" target="_blank" rel="noopener noreferrer" className="flex-1 btn-primary bg-[#25D366] hover:bg-[#1fae52] shadow-none flex items-center justify-center gap-2 py-3 text-sm">
                                WhatsApp
                            </a>
                        </div>
                    </div>

                    <div className="h-64 rounded-3xl overflow-hidden glass border border-white/10 p-2">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113575.89060682283!2d94.84307524999999!3d27.4728564!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x374097eb63d91cf3%3A0xcda196d299ea43ce!2sDibrugarh%2C%20Assam!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, borderRadius: '16px' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Dibrugarh Map"
                        ></iframe>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
