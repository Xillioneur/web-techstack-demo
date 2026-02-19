"use client";

import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Pencil, Trash2, GripVertical, Calendar, AlertCircle } from "lucide-react";
import type { Task } from "@prisma/client";
import { cn } from "~/lib/utils";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : 0,
  };

  const priorityColors = {
    HIGH: "text-red-600 bg-red-50 border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900/30",
    MEDIUM: "text-amber-600 bg-amber-50 border-amber-100 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-900/30",
    LOW: "text-emerald-600 bg-green-50 border-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30",
  };

  const statusIcons = {
    NOT_STARTED: "○",
    IN_PROGRESS: "◑",
    COMPLETED: "●",
  };

  return (
    <div ref={setNodeRef} style={style} className={cn(isDragging && "pointer-events-none")}>
      <Card className="group border-none bg-background shadow-[0_2px_10px_-1px_rgba(0,0,0,0.02),0_1px_4px_-1px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 rounded-2xl overflow-hidden mb-3">
        <CardContent className="p-0">
          <div className="flex items-stretch">
            {/* Drag Handle */}
            <div 
              {...attributes} 
              {...listeners}
              className="flex items-center justify-center w-10 bg-muted/10 hover:bg-muted/30 cursor-grab active:cursor-grabbing transition-colors"
            >
              <GripVertical className="h-4 w-4 text-muted-foreground/40" />
            </div>

            {/* Content */}
            <div className="flex-1 p-5 min-w-0">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={cn(
                    "flex-shrink-0 text-lg leading-none",
                    task.status === "COMPLETED" ? "text-primary" : "text-muted-foreground"
                  )}>
                    {statusIcons[task.status as keyof typeof statusIcons] || "○"}
                  </span>
                  <h3 className={cn(
                    "font-semibold text-base truncate",
                    task.status === "COMPLETED" && "text-muted-foreground line-through decoration-muted-foreground/30"
                  )}>
                    {task.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full hover:bg-primary/5 hover:text-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(task);
                    }}
                    onPointerDown={(e) => e.stopPropagation()}
                  >
                    <Pencil className="h-3.5 w-4" />
                    <span className="sr-only">Edit</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-full hover:bg-destructive/5 hover:text-destructive"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(task.id);
                    }}
                    onPointerDown={(e) => e.stopPropagation()}
                  >
                    <Trash2 className="h-3.5 w-4" />
                    <span className="sr-only">Delete</span>
                  </Button>
                </div>
              </div>

              {task.description && (
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 pl-7">
                  {task.description}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pl-7">
                <span className={cn(
                  "text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border transition-colors",
                  priorityColors[task.priority as keyof typeof priorityColors]
                )}>
                  {task.priority}
                </span>
                
                <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                  {task.status.replace('_', ' ')}
                </span>

                {task.dueDate && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground ml-auto">
                    <Calendar className="h-3 w-3" />
                    <span>{new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
