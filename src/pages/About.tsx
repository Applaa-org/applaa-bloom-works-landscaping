import { Leaf, Target, Users } from "lucide-react";

const AboutPage = () => {
  return (
    <>
      <section className="bg-primary/5 py-20">
        <div className="container max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">About Bloom Works</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Passionate about creating beautiful, sustainable outdoor spaces that connect people with nature.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Our Story</h2>
            <p className="mt-4 text-gray-600">
              Founded in 2010, Bloom Works Landscaping started as a small local service with a simple mission: to bring professional, creative, and eco-friendly gardening solutions to our community. Over the years, our passion for horticulture and design has helped us grow into a trusted name in landscaping across the UK.
            </p>
            <p className="mt-4 text-gray-600">
              Our team is composed of certified horticulturists, skilled landscape designers, and dedicated gardeners who share a commitment to quality and customer satisfaction. We believe every garden has a story to tell, and we're here to help you write it.
            </p>
          </div>
          <div>
            <img src="https://picsum.photos/seed/team/800/600" alt="Bloom Works Team" className="rounded-lg shadow-lg" />
          </div>
        </div>
      </section>

      <section className="py-24 bg-stone-50">
        <div className="container max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">Our Values</h2>
            <p className="mt-2 text-gray-600">The principles that guide our work every day.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
              <p className="text-muted-foreground">We prioritize eco-friendly practices, from water conservation to promoting biodiversity, ensuring our gardens are as good for the planet as they are for the soul.</p>
            </div>
            <div className="p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Craftsmanship</h3>
              <p className="text-muted-foreground">With meticulous attention to detail and the use of high-quality materials, we build landscapes that are not only beautiful but also durable and timeless.</p>
            </div>
            <div className="p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Client Partnership</h3>
              <p className="text-muted-foreground">Your vision is our blueprint. We work collaboratively with you at every step, ensuring the final result is a true reflection of your dream outdoor space.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;