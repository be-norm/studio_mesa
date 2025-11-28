import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Testimonials } from "@/components/Testimonials";
import { Press } from "@/components/Press";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <Image
          src="/images/hero.png"
          alt="Warm contemporary living room"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 tracking-wide drop-shadow-md">
            Interiors that feel as good as they look.
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl font-light tracking-wider">
            Warm, contemporary spaces designed for the way you live.
          </p>
          <Link
            href="/contact"
            className="bg-cream text-charcoal px-8 py-3 uppercase tracking-widest text-sm hover:bg-white transition-colors duration-300"
          >
            Start Your Project
          </Link>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 md:py-32 bg-cream px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-serif text-charcoal mb-8">
            Designed with Soul, Without Pretense
          </h2>
          <p className="text-lg text-charcoal/80 leading-relaxed mb-12">
            Studio Mesa is a bicoastal interior design studio creating interiors that feel as good as they look. With roots in Los Angeles and the Hudson Valley, we specialize in warm, contemporary spaces that are equal parts tailored and lived-in. Led by principal designers Jill Norman and Cameron Shepherd, our detail-driven process is thoughtfully customized to how you live.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center text-charcoal uppercase tracking-widest text-sm border-b border-charcoal pb-1 hover:text-taupe hover:border-taupe transition-colors"
          >
            Our Services <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Press Section */}
      <Press />

      {/* Featured Projects */}
      <section className="py-20 bg-white px-6">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl font-serif text-charcoal">Selected Works</h2>
            <Link
              href="/projects"
              className="hidden md:inline-flex items-center text-sm uppercase tracking-widest text-charcoal hover:text-taupe transition-colors"
            >
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group cursor-pointer">
              <div className="relative aspect-[4/3] overflow-hidden mb-4">
                <Image
                  src="/images/project1.png"
                  alt="Modern Farmhouse Kitchen"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-serif text-charcoal mb-1">Hudson Valley Farmhouse</h3>
              <p className="text-sm text-taupe uppercase tracking-wider">Renovation</p>
            </div>
            <div className="group cursor-pointer md:mt-16">
              <div className="relative aspect-[4/3] overflow-hidden mb-4">
                <Image
                  src="/images/project2.png"
                  alt="Serene Bedroom"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-serif text-charcoal mb-1">Los Angeles Bungalow</h3>
              <p className="text-sm text-taupe uppercase tracking-wider">Full Furnishing</p>
            </div>
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link
              href="/projects"
              className="inline-flex items-center text-sm uppercase tracking-widest text-charcoal hover:text-taupe transition-colors"
            >
              View All Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-24 bg-beige px-6 text-center">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-serif text-charcoal mb-6">
            Ready to transform your space?
          </h2>
          <p className="text-charcoal/80 mb-10">
            Whether it’s a renovation or a new build, we design with soul and without pretense. Let&apos;s create something beautiful together.
          </p>
          <Link
            href="/contact"
            className="bg-charcoal text-cream px-8 py-3 uppercase tracking-widest text-sm hover:bg-dark-green transition-colors duration-300"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
