"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        projectType: "",
        budget: "",
        message: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would send data to an API
        console.log("Form submitted:", formData);
        alert("Thank you for your inquiry! We will be in touch soon.");
        setFormData({ name: "", email: "", projectType: "", budget: "", message: "" });
    };

    return (
        <div className="pt-32 pb-20 px-6 bg-white min-h-screen">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">Get in Touch</h1>
                    <p className="text-lg text-charcoal/80 max-w-xl mx-auto">
                        We&apos;d love to hear about your project. Please fill out the form below and we&apos;ll get back to you shortly.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-2xl font-serif text-charcoal mb-6">Studio Mesa</h2>
                        <div className="space-y-6 text-charcoal/80">
                            <p>
                                Based in Los Angeles & Hudson Valley.<br />
                                Available for projects worldwide.
                            </p>
                            <div>
                                <h3 className="text-sm uppercase tracking-widest text-taupe mb-1">Email</h3>
                                <a href="mailto:hello@studiomesadesign.com" className="hover:text-charcoal transition-colors">
                                    hello@studiomesadesign.com
                                </a>
                            </div>
                            <div>
                                <h3 className="text-sm uppercase tracking-widest text-taupe mb-1">Social</h3>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-charcoal transition-colors">
                                    @studio_mesa
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm uppercase tracking-widest text-charcoal mb-2">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full border-b border-beige py-2 focus:outline-none focus:border-charcoal transition-colors bg-transparent"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm uppercase tracking-widest text-charcoal mb-2">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full border-b border-beige py-2 focus:outline-none focus:border-charcoal transition-colors bg-transparent"
                                placeholder="your@email.com"
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="projectType" className="block text-sm uppercase tracking-widest text-charcoal mb-2">Project Type</label>
                                <select
                                    id="projectType"
                                    name="projectType"
                                    value={formData.projectType}
                                    onChange={handleChange}
                                    className="w-full border-b border-beige py-2 focus:outline-none focus:border-charcoal transition-colors bg-transparent"
                                >
                                    <option value="">Select...</option>
                                    <option value="Renovation">Renovation</option>
                                    <option value="New Build">New Build</option>
                                    <option value="Furnishing">Furnishing</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="budget" className="block text-sm uppercase tracking-widest text-charcoal mb-2">Budget</label>
                                <select
                                    id="budget"
                                    name="budget"
                                    value={formData.budget}
                                    onChange={handleChange}
                                    className="w-full border-b border-beige py-2 focus:outline-none focus:border-charcoal transition-colors bg-transparent"
                                >
                                    <option value="">Select...</option>
                                    <option value="<50k">&lt; $50k</option>
                                    <option value="50k-100k">$50k - $100k</option>
                                    <option value="100k-250k">$100k - $250k</option>
                                    <option value="250k+">$250k+</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm uppercase tracking-widest text-charcoal mb-2">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={4}
                                required
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full border-b border-beige py-2 focus:outline-none focus:border-charcoal transition-colors bg-transparent resize-none"
                                placeholder="Tell us about your project..."
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-charcoal text-cream py-4 uppercase tracking-widest text-sm hover:bg-dark-green transition-colors duration-300 flex items-center justify-center"
                        >
                            Send Inquiry <Send className="ml-2 h-4 w-4" />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
