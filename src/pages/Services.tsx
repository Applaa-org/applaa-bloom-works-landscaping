import { services } from "@/data/services";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

const ServicesPage = () => {
  return (
    <>
      <section className="bg-primary/5 py-20">
        <div className="container max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">Our Services</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            From routine maintenance to complete garden transformations, we offer a full range of professional landscaping services.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="flex flex-col">
                <CardHeader className="flex-row items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  <p className="text-muted-foreground flex-grow">{service.description}</p>
                  <p className="mt-4 font-semibold text-primary">{service.pricing}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-100 py-20">
        <div className="container max-w-7xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800">Ready to Start Your Project?</h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Whether you have a clear vision or need some inspiration, our team is here to help you create the garden of your dreams.
            </p>
            <Button asChild size="lg" className="mt-8">
                <Link to="/contact">Get a Free Quote</Link>
            </Button>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;