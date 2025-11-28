import Link from "next/link";
import { Check } from "lucide-react";

const services = [
    {
        title: "Full Service Design",
        description: "The definitive Studio Mesa experience. We oversee your project from the first sketch to the final install, managing every detail of construction, procurement, and styling. We act as your advocate and creative partner, ensuring a cohesive vision and a seamless process.",
        features: [
            "Immersive 3D Visualization",
            "Comprehensive Construction Documentation",
            "End-to-End Project Management",
            "Exclusive Trade Sourcing & Procurement",
            "Turnkey Installation & Styling",
        ],
        cta: "Inquire for Full Service",
        href: "/contact?service=full-service",
    },
    {
        title: "Virtual Design",
        description: "A complete design toolkit for the DIY-savvy. Ideal for room refreshes and furnishing projects where you manage the install. We deliver a fully realized design plan—including layouts and shopping lists—empowering you to execute the vision on your timeline.",
        features: [
            "Comprehensive Digital Design Plan",
            "Optimized Floor Plans & Layouts",
            "Curated Furniture & Finish Selections",
            "Click-to-Buy Shopping Lists",
            "Virtual Design Presentation",
        ],
        cta: "Start Your Project",
        href: "/contact?service=virtual-design",
    },
    {
        title: "Digital Design Workshops",
        description: "Expert advice, exactly when you need it. In this high-impact 75-minute video session, we solve your specific design dilemmas—from floor plans to paint colors. It’s the perfect way to get professional direction before you commit to a larger project.",
        features: [
            "75-Minute Focused Strategy Session",
            "Real-Time Solutions & Sourcing",
            "Creditable Towards Full Service",
            "Perfect for DIY & Quick Fixes",
            "Immediate Design Clarity",
        ],
        cta: "Book a Session",
        href: "/contact?service=workshop",
    },
];

const process = [
    {
        step: "01",
        title: "Discovery",
        description: "We start with a consultation to understand your vision, needs, and budget. This is where we get to know you and your space.",
    },
    {
        step: "02",
        title: "Design Concept",
        description: "We present a comprehensive design direction, including mood boards, floor plans, and initial material selections.",
    },
    {
        step: "03",
        title: "Detailed Design",
        description: "Once the concept is approved, we dive into the details. We create detailed drawings, specify all items, and finalize the budget.",
    },
    {
        step: "04",
        title: "Execution",
        description: "We manage the procurement, coordinate with trades, and oversee the construction or installation process.",
    },
    {
        step: "05",
        title: "Reveal",
        description: "The best part. We install furniture, style accessories, and welcome you into your new home.",
    },
];

export default function ServicesPage() {
    return (
        <div className="pt-32 pb-20 px-6 bg-cream min-h-screen">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center mb-20">
                    <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">Our Services</h1>
                    <p className="text-lg text-charcoal/80 max-w-2xl mx-auto">
                        We offer a holistic approach to design, ensuring every element of your home is considered and cohesive.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
                    {services.map((service, index) => (
                        <div
                            key={service.title}
                            className={`bg-white p-8 shadow-sm border border-beige flex flex-col h-full ${index === 0 ? "md:col-span-2 md:p-12" : ""}`}
                        >
                            <div className={index === 0 ? "md:flex md:gap-12 md:items-start" : ""}>
                                <div className={index === 0 ? "md:flex-1" : ""}>
                                    <h3 className={`font-serif text-charcoal mb-4 ${index === 0 ? "text-3xl md:text-4xl" : "text-2xl"}`}>{service.title}</h3>
                                    <p className="text-charcoal/70 mb-8 leading-relaxed flex-grow">{service.description}</p>
                                </div>
                                <ul className={`space-y-3 mt-auto ${index === 0 ? "md:flex-1 md:mt-0 md:bg-cream/50 md:p-8 md:rounded-lg" : ""}`}>
                                    {service.features.map((feature) => (
                                        <li key={feature} className="flex items-start text-sm text-charcoal/80">
                                            <Check className="h-4 w-4 text-taupe mr-3 mt-1 flex-shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className={`mt-8 ${index === 0 ? "md:mt-10 md:w-1/3 md:mx-auto" : "mt-auto pt-8"}`}>
                                <Link
                                    href={service.href}
                                    className="block w-full text-center bg-charcoal text-cream py-4 uppercase tracking-widest text-sm hover:bg-dark-green transition-colors duration-300"
                                >
                                    {service.cta}
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Process Section */}
                <div className="mb-20">
                    <h2 className="text-3xl font-serif text-charcoal mb-12 text-center">The Process</h2>
                    <div className="space-y-12">
                        {process.map((item) => (
                            <div key={item.step} className="flex flex-col md:flex-row gap-6 md:gap-12 items-start border-t border-beige pt-8">
                                <span className="text-4xl font-serif text-beige font-bold">{item.step}</span>
                                <div>
                                    <h3 className="text-xl font-serif text-charcoal mb-2">{item.title}</h3>
                                    <p className="text-charcoal/70 max-w-xl">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <div className="text-center bg-white p-12 border border-beige">
                    <h2 className="text-2xl font-serif text-charcoal mb-4">Not sure what you need?</h2>
                    <p className="text-charcoal/70 mb-8">
                        Let&apos;s chat about your project and find the right fit for you.
                    </p>
                    <Link
                        href="/contact"
                        className="bg-charcoal text-cream px-8 py-3 uppercase tracking-widest text-sm hover:bg-dark-green transition-colors duration-300"
                    >
                        Inquire Now
                    </Link>
                </div>
            </div>
        </div>
    );
}
