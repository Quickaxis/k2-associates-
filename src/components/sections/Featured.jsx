import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';

const properties = [
    {
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        title: "Luxury 3BHK Apartment",
        location: "West Milan Nagar, Dibrugarh",
        price: "₹ 65 Lakhs Onwards"
    },
    {
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        title: "Premium 2BHK Flat",
        location: "Near AGV Bank, Dibrugarh",
        price: "₹ 45 Lakhs Onwards"
    },
    {
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        title: "Exclusive Penthouse",
        location: "Bordoloi Avenue, Dibrugarh",
        price: "Price on Request"
    }
];

const Featured = () => {
    return (
        <section id="properties" className="section-padding relative">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <div className="text-primary font-medium tracking-wider uppercase mb-2">Exclusive Listings</div>
                <h2 className="heading-md">
                    Featured <span className="text-primary text-glow">Properties</span>
                </h2>
                <p className="text-muted text-lg">
                    Explore our handpicked selection of premium residential properties from trusted builders in Dibrugarh.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {properties.map((prop, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="glass rounded-2xl overflow-hidden group border border-white/5 hover:border-primary/50 transition-all duration-300"
                    >
                        <div className="relative h-64 overflow-hidden">
                            <img
                                src={prop.image}
                                alt={prop.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                                <div className="bg-primary/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold">
                                    {prop.price}
                                </div>
                            </div>
                        </div>

                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-primary transition-colors">{prop.title}</h3>
                            <div className="flex items-center text-muted text-sm mb-6">
                                <MapPin size={16} className="mr-2 text-primary" />
                                {prop.location}
                            </div>

                            <a
                                href={`https://wa.me/919864012017?text=Hello%20K2%20Associates%20Prime,%20I'm%20interested%20in%20the%20${prop.title}%20located%20at%20${prop.location}.`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <button className="w-full btn-outline flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white border-white/10 group-hover:border-primary">
                                    <Calendar size={18} />
                                    Book Visit
                                </button>
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Featured;
