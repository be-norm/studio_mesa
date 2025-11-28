import Image from "next/image";

const projects = [
    {
        id: 1,
        title: "Hudson Valley Farmhouse",
        category: "Renovation",
        image: "/images/project1.png",
        location: "Hudson Valley, NY",
    },
    {
        id: 2,
        title: "Los Angeles Bungalow",
        category: "Full Furnishing",
        image: "/images/project2.png",
        location: "Los Angeles, CA",
    },
    {
        id: 3,
        title: "Silver Lake Modern",
        category: "New Build",
        image: "/images/hero.png",
        location: "Los Angeles, CA",
    },
    {
        id: 4,
        title: "Upstate Retreat",
        category: "Renovation",
        image: "/images/project1.png", // Reusing for demo
        location: "Catskills, NY",
    },
];

export default function ProjectsPage() {
    return (
        <div className="pt-32 pb-20 px-6 bg-white min-h-screen">
            <div className="container mx-auto">
                <h1 className="text-4xl md:text-5xl font-serif text-charcoal mb-4 text-center">Our Work</h1>
                <p className="text-center text-taupe max-w-2xl mx-auto mb-16">
                    A collection of tailored interiors across the East and West Coasts.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
                    {projects.map((project, index) => (
                        <div
                            key={project.id}
                            className={`group cursor-pointer ${index % 2 === 1 ? "md:mt-16" : ""}`}
                        >
                            <div className="relative aspect-[4/3] overflow-hidden mb-4 bg-beige">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <div className="flex justify-between items-baseline">
                                <h3 className="text-xl font-serif text-charcoal">{project.title}</h3>
                                <span className="text-xs text-taupe uppercase tracking-widest">{project.location}</span>
                            </div>
                            <p className="text-sm text-taupe uppercase tracking-wider mt-1">{project.category}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
