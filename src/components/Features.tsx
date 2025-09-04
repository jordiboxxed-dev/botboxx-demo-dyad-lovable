import { Zap, BarChart, Users } from "lucide-react";

export const Features = () => {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted-foreground px-3 py-1 text-sm text-background">
              Key Features
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Everything You Need to Succeed
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our platform is packed with features to help you achieve your
              goals.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
          <div className="grid gap-1">
            <div className="flex items-center gap-2">
              <Zap className="h-8 w-8 text-primary" />
              <h3 className="text-xl font-bold">Lightning Fast</h3>
            </div>
            <p className="text-muted-foreground">
              Our platform is optimized for speed and performance.
            </p>
          </div>
          <div className="grid gap-1">
            <div className="flex items-center gap-2">
              <BarChart className="h-8 w-8 text-primary" />
              <h3 className="text-xl font-bold">Powerful Analytics</h3>
            </div>
            <p className="text-muted-foreground">
              Get detailed insights into your performance and progress.
            </p>
          </div>
          <div className="grid gap-1">
            <div className="flex items-center gap-2">
              <Users className="h-8 w-8 text-primary" />
              <h3 className="text-xl font-bold">Community Support</h3>
            </div>
            <p className="text-muted-foreground">
              Join a vibrant community of learners and experts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};