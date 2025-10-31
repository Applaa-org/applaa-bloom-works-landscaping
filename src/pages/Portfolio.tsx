import { useState } from "react";
import { portfolioProjects, portfolioCategories } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const PortfolioPage = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects =
    filter === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === filter);

  return (
    <>
      <section className="bg-primary/5 py-20">
        <div className="container max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary">Our Work</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            A showcase of our craftsmanship and the beautiful spaces we've had the pleasure of creating.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container max-w-7xl mx-auto">
          <div className="flex justify-center flex-wrap gap-2 mb-12">
            {portfolioCategories.map((category) => (
              <Button
                key={category}
                variant={filter === category ? "default" : "outline"}
                onClick={() => setFilter(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Dialog key={project.id}>
                <DialogTrigger asChild>
                  <Card className="overflow-hidden cursor-pointer group">
                    <div className="relative">
                      <img
                        src={project.afterImage}
                        alt={project.title}
                        className="w-full h-60 object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
                    </div>
                    <CardContent className="p-4">
                      <p className="text-sm text-primary">{project.category}</p>
                      <h3 className="font-semibold text-lg">{project.title}</h3>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <DialogHeader>
                    <DialogTitle className="text-2xl">{project.title}</DialogTitle>
                    <DialogDescription>{project.category}</DialogDescription>
                  </DialogHeader>
                  <div className="grid md:grid-cols-2 gap-6 mt-4">
                    <div>
                      <h4 className="font-semibold mb-2">Before</h4>
                      <img src={project.beforeImage} alt={`Before - ${project.title}`} className="rounded-md" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">After</h4>
                      <img src={project.afterImage} alt={`After - ${project.title}`} className="rounded-md" />
                    </div>
                  </div>
                  <p className="mt-4 text-muted-foreground">{project.description}</p>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PortfolioPage;