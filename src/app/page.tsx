import Link from "next/link";
import { auth } from "~/server/auth-config";
import { HydrateClient } from "~/lib/trpc/server";
import { Button } from "~/components/ui/button";
import { ArrowRight, CheckCircle2, Cloud, Zap, Shield } from "lucide-react";

export default async function Home() {
  const session = await auth();

  return (
    <HydrateClient>
      <main className="flex min-h-screen flex-col bg-background text-foreground selection:bg-primary/10">
        {/* Navigation */}
        <nav className="flex items-center justify-between p-6 lg:px-12 sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">LuminaTasks</span>
          </div>
          <div className="flex items-center gap-4">
            {session ? (
              <Button asChild variant="ghost">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            ) : (
              <Button asChild variant="ghost">
                <Link href="/api/auth/signin">Log in</Link>
              </Button>
            )}
            <Button asChild>
              <Link href={session ? "/dashboard" : "/api/auth/signin"}>
                {session ? "Open App" : "Get Started"}
              </Link>
            </Button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center lg:pt-32 lg:pb-32 overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute top-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />
          
          <div className="container relative z-10 max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center rounded-full border bg-muted/50 px-3 py-1 text-sm font-medium text-muted-foreground animate-in fade-in slide-in-from-top-4 duration-1000">
              <span className="mr-2 rounded-full bg-primary/20 px-2 py-0.5 text-[10px] text-primary">NEW</span>
              Offline synchronization is now live.
            </div>
            
            <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
              Master your day, <br />
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">anywhere you are.</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in duration-1000 delay-200">
              LuminaTasks is a mindful productivity engine built for speed, resilience, and clarity. 
              Work offline, sync instantly, and stay focused on what truly matters.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 animate-in fade-in duration-1000 delay-300">
              <Button asChild size="lg" className="rounded-full px-8 h-12 text-base font-semibold group">
                <Link href={session ? "/dashboard" : "/api/auth/signin"}>
                  Start for free <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base font-semibold">
                Explore features
              </Button>
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section className="container mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div className="md:col-span-2 group relative overflow-hidden rounded-3xl border bg-card p-8 transition-all hover:shadow-2xl hover:shadow-primary/5">
              <div className="flex flex-col h-full justify-between gap-12">
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Cloud className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold">Resilient Offline Mode</h3>
                  <p className="text-muted-foreground text-lg max-w-md">
                    Lost connection? No problem. LuminaTasks works fully offline, queueing your changes 
                    and synchronizing them the moment you're back online. Your flow remains unbroken.
                  </p>
                </div>
                <div className="relative h-48 w-full bg-muted/30 rounded-xl border border-dashed flex items-center justify-center overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                   <span className="text-sm text-muted-foreground font-mono">SYNCING_LOCAL_DB... OK</span>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border bg-card p-8 transition-all hover:shadow-2xl hover:shadow-primary/5">
              <div className="flex flex-col h-full gap-6">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Blink-and-you-miss-it Speed</h3>
                <p className="text-muted-foreground">
                  Powered by Next.js 16 and Turbopack, LuminaTasks delivers near-instant interactions and 
                  fluid transitions that feel more like a native app than a website.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border bg-card p-8 transition-all hover:shadow-2xl hover:shadow-primary/5">
              <div className="flex flex-col h-full gap-6">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <Shield className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold">Enterprise Security</h3>
                <p className="text-muted-foreground">
                  Your data belongs to you. We use industry-standard encryption and secure authentication 
                  via Auth.js to ensure your tasks and prose stay private.
                </p>
              </div>
            </div>

            <div className="md:col-span-2 group relative overflow-hidden rounded-3xl border bg-card p-8 transition-all hover:shadow-2xl hover:shadow-primary/5">
              <div className="flex flex-col h-full gap-6">
                <h3 className="text-2xl font-bold">A Digital Garden for Your Thoughts</h3>
                <p className="text-muted-foreground text-lg">
                  Every task can be more than just a checkbox. With full Markdown support, 
                  you can write detailed prose, maintain checklists, and organize your mind with clarity.
                </p>
                <div className="mt-4 p-4 rounded-xl bg-muted/50 font-mono text-sm border">
                  <span className="text-primary">## Project Launch</span><br />
                  - [x] Finalize database schema<br />
                  - [ ] Write launch announcement<br />
                  - [ ] Invite beta testers
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-auto border-t py-12 px-6 lg:px-12 bg-muted/30">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-primary flex items-center justify-center">
                <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold tracking-tight">LuminaTasks</span>
            </div>
            <p className="text-sm text-muted-foreground italic">
              "Productivity is not about doing more, but about becoming more."
            </p>
            <div className="text-sm text-muted-foreground">
              © 2026 LuminaTasks. All rights reserved.
            </div>
          </div>
        </footer>
      </main>
    </HydrateClient>
  );
}
