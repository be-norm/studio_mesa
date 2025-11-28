import { Quote } from "lucide-react";

const testimonials = [
    {
        id: 1,
        text: "Jill and Cameron completely transformed our home. They understood our vision immediately and elevated it in ways we couldn't have imagined. The process was seamless and enjoyable.",
        author: "Sarah & Mark",
        location: "Los Angeles, CA",
    },
    {
        id: 2,
        text: "Studio Mesa has an incredible eye for detail. They managed our renovation from start to finish, and the result is a space that feels both sophisticated and incredibly comfortable.",
        author: "James D.",
        location: "Hudson Valley, NY",
    },
    {
        id: 3,
        text: "Working with Studio Mesa was the best investment we made in our new build. Their holistic approach ensured every finish and furniture piece worked together perfectly.",
        author: "Emily R.",
        location: "Pasadena, CA",
    },
];

export function Testimonials() {
    return (
        <section className="py-24 bg-cream px-6">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-serif text-charcoal mb-4">Client Stories</h2>
                    <div className="w-12 h-px bg-taupe mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {testimonials.map((item) => (
                        <div key={item.id} className="flex flex-col items-center text-center">
                            <Quote className="text-taupe/30 w-8 h-8 mb-6" />
                            <p className="text-charcoal/80 italic mb-6 leading-relaxed font-serif text-lg">
                                "{item.text}"
                            </p>
                            <div>
                                <p className="text-sm uppercase tracking-widest text-charcoal font-bold mb-1">
                                    {item.author}
                                </p>
                                <p className="text-xs text-taupe uppercase tracking-wider">
                                    {item.location}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
