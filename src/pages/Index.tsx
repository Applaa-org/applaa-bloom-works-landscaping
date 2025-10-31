import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/data/services";
import { portfolioProjects } from "@/data/portfolio";
import { testimonials } from "@/data/testimonials";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";

const Index = () => {
  const featuredServices = services.slice(0, 3);
  const featuredProjects = portfolioProjects.slice(0, 3);
  const featuredTestimonials = testimonials.slice(0, 2);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img
          src="https://picsum.photos/seed/landscape/1600/900"
          alt="Beautifully landscaped garden"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container max-w-7xl mx-auto relative z-20 text-center">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Crafting Your Dream Outdoor Space
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">
            Professional landscaping and garden design services to bring your vision to life.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link to="/contact">Get a Free Quote</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link to="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="container max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Our Services</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              We provide a comprehensive range of services to meet all your landscaping needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <Card key={service.id}>
                <CardHeader className="flex-row items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link to="/services">
                Explore All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 bg-stone-50">
        <div className="container max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Featured Projects</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
              See the quality of our work and get inspired for your own project.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <Link to="/portfolio" key={project.id}>
                <Card className="overflow-hidden group">
                  <div className="relative">
                    <img
                      src={project.afterImage}
                      alt={project.title}
                      className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-4">
                    <p className="text-sm text-primary">{project.category}</p>
                    <h3 className="font-semibold text-lg">{project.title}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-primary/5">
        <div className="container max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {featuredTestimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-muted-foreground italic">"{testimonial.quote}"</blockquote>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;