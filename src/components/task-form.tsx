"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { api } from "~/lib/trpc/react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { MarkdownEditor } from "~/components/markdown-editor";
import { Loader2 } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  description: z.string().optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  status: z.enum(["NOT_STARTED", "IN_PROGRESS", "COMPLETED"]),
  dueDate: z.date().optional().nullable(),
});

type TaskFormInput = z.infer<typeof formSchema>;

interface TaskFormProps {
  initialData?: any;
  onSuccess?: () => void;
}

export function TaskForm({ initialData, onSuccess }: TaskFormProps) {
  const [description, setDescription] = useState(initialData?.description || "");
  const utils = api.useUtils();

  const form = useForm<TaskFormInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
      priority: initialData?.priority || "MEDIUM",
      status: initialData?.status || "NOT_STARTED",
      dueDate: initialData?.dueDate ? new Date(initialData.dueDate) : undefined,
    },
  });

  const createTask = api.task.create.useMutation({
    onMutate: async (newTask) => {
      await utils.task.list.cancel();
      const previousTasks = utils.task.list.getData();

      utils.task.list.setData(undefined, (old: any) => {
        if (old) {
          const optimisticTask = {
            ...newTask,
            id: `optimistic-${Date.now()}`,
            createdAt: new Date(),
            updatedAt: new Date(),
            userId: "temp",
          };
          return {
            ...old,
            tasks: [optimisticTask, ...old.tasks],
          };
        }
        return old;
      });

      return { previousTasks };
    },
    onError: (err, newTask, context) => {
      console.error("Optimistic update failed:", err);
      utils.task.list.setData(undefined, context?.previousTasks);
    },
    onSettled: () => {
      void utils.task.list.invalidate();
    },
    onSuccess: () => {
      form.reset();
      setDescription("");
      onSuccess?.();
    }
  });

  const updateTask = api.task.update.useMutation({
    onSuccess: () => {
      void utils.task.list.invalidate();
      onSuccess?.();
    }
  });

  async function onSubmit(values: TaskFormInput) {
    if (initialData?.id) {
      updateTask.mutate({ id: initialData.id, ...values });
    } else {
      createTask.mutate(values as any);
    }
  }

  const isPending = createTask.isPending || updateTask.isPending;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Title</FormLabel>
              <FormControl>
                <Input 
                  placeholder="What needs to be done?" 
                  className="border-none bg-muted/50 focus-visible:ring-primary/20 h-11 px-4 text-base" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="priority"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Priority</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="border-none bg-muted/50 focus:ring-primary/20">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="LOW">Low</SelectItem>
                    <SelectItem value="MEDIUM">Medium</SelectItem>
                    <SelectItem value="HIGH">High</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="border-none bg-muted/50 focus:ring-primary/20">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="NOT_STARTED">Not Started</SelectItem>
                    <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                    <SelectItem value="COMPLETED">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Description & Prose</Label>
          <MarkdownEditor
            value={description}
            onChange={(val) => {
              setDescription(val);
              form.setValue("description", val);
            }}
            placeholder="Describe the task in detail..."
            className="rounded-xl overflow-hidden border-none"
          />
        </div>

        <Button type="submit" disabled={isPending} className="w-full h-11 rounded-xl text-base font-semibold shadow-lg shadow-primary/10">
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isPending ? (initialData ? "Updating..." : "Planting...") : (initialData ? "Save Changes" : "Plant Task")}
        </Button>
      </form>
    </Form>
  );
}
