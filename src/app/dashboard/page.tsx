import { redirect } from "next/navigation";
import { auth } from "~/server/auth-config";
import { api, HydrateClient } from "~/lib/trpc/server";
import { TaskBoard } from "~/components/task-board";
import { TaskForm } from "~/components/task-form";
import { Button } from "~/components/ui/button";
import { 
  LayoutDashboard, 
  Plus, 
  Settings, 
  LogOut, 
  Search,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/api/auth/signin");
  }

  // Prefetch tasks for HydrateClient
  void api.task.list.prefetch({ limit: 50 });

  return (
    <HydrateClient>
      <div className="flex min-h-screen bg-muted/20">
        {/* Sidebar */}
        <aside className="hidden lg:flex w-64 flex-col border-r bg-background sticky top-0 h-screen">
          <div className="p-6 border-b flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight">LuminaTasks</span>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            <Button asChild variant="secondary" className="w-full justify-start gap-2">
              <Link href="/dashboard">
                <LayoutDashboard className="h-4 w-4" />
                Tasks
              </Link>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground">
              <Settings className="h-4 w-4" />
              Settings
            </Button>
          </nav>

          <div className="p-4 border-t mt-auto">
            <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50 mb-4 overflow-hidden">
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary shrink-0">
                {session.user?.name?.charAt(0) || "U"}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{session.user?.name}</p>
                <p className="text-[10px] text-muted-foreground truncate">{session.user?.email}</p>
              </div>
            </div>
            <Button asChild variant="ghost" className="w-full justify-start gap-2 text-destructive hover:bg-destructive/10 hover:text-destructive">
              <Link href="/api/auth/signout">
                <LogOut className="h-4 w-4" />
                Sign out
              </Link>
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          {/* Header */}
          <header className="h-16 border-b bg-background/80 backdrop-blur-md flex items-center justify-between px-6 lg:px-8 shrink-0">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative w-full max-w-md hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search your tasks..." 
                  className="w-full bg-muted/50 border rounded-full py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-4">
               {/* Mobile Nav Trigger could go here */}
               <div className="lg:hidden h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                {session.user?.name?.charAt(0) || "U"}
              </div>
            </div>
          </header>

          {/* Scrollable Dashboard Area */}
          <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-10 custom-scrollbar">
            <div className="max-w-6xl mx-auto space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="text-3xl font-bold tracking-tight">Your Digital Garden</h1>
                  <p className="text-muted-foreground">Cultivate your thoughts and manage your journey.</p>
                </div>
                
                {/* Mobile-only create button? Or just consistent */}
                {/* <Button className="gap-2 rounded-full shadow-lg shadow-primary/20">
                  <Plus className="h-4 w-4" />
                  New Task
                </Button> */}
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                {/* Task Form Column */}
                <section className="xl:col-span-4 space-y-6">
                  <div className="bg-background rounded-3xl border p-6 shadow-sm sticky top-0">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="h-6 w-6 rounded bg-primary/10 flex items-center justify-center text-primary">
                        <Plus className="h-4 w-4" />
                      </div>
                      <h2 className="font-bold">Plant a New Task</h2>
                    </div>
                    <TaskForm />
                  </div>
                </section>

                {/* Task List Column */}
                <section className="xl:col-span-8 space-y-6">
                   <div className="flex items-center justify-between">
                      <h2 className="font-bold flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                        Active Growth
                      </h2>
                      <div className="flex gap-2">
                        {/* Filters could go here */}
                      </div>
                   </div>
                   
                   <DashboardTaskList />
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </HydrateClient>
  );
}

/**
 * A wrapper component to fetch tasks on the server and pass to TaskBoard
 */
async function DashboardTaskList() {
  const data = await api.task.list({ limit: 50 });
  
  if (data.tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed rounded-3xl bg-muted/10">
        <div className="h-16 w-16 rounded-3xl bg-muted flex items-center justify-center mb-4">
          <CheckCircle2 className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold">The garden is empty</h3>
        <p className="text-muted-foreground max-w-xs mx-auto">
          Start adding tasks to see them bloom in your dashboard.
        </p>
      </div>
    );
  }

  return <TaskBoard initialTasks={data.tasks} />;
}
