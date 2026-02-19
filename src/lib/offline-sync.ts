import { db } from "./db/dexie";
import { api } from "./trpc/react";
import type { Task } from "@prisma/client";

// --- Offline Task Management ---
export async function addTaskOffline(task: Omit<Task, "id" | "createdAt" | "updatedAt">) {
  const tempId = `temp-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  const fullTask: Task = {
    ...task,
    id: tempId,
    createdAt: new Date(),
    updatedAt: new Date(),
  } as Task;
  await db.tasks.add(fullTask as any);
  await addMutation("create", "Task", fullTask);
  return fullTask;
}

export async function updateTaskOffline(taskId: string, updates: Partial<Task>) {
  await db.tasks.update(taskId, updates as any);
  await addMutation("update", "Task", { id: taskId, ...updates });
}

export async function deleteTaskOffline(taskId: string) {
  await db.tasks.delete(taskId);
  await addMutation("delete", "Task", { id: taskId });
}

export async function getTasksOffline(): Promise<Task[]> {
  return db.tasks.toArray() as unknown as Task[];
}

// --- Pending Mutations Queue ---
async function addMutation(type: "create" | "update" | "delete", entity: "Task", payload: any) {
  await db.pendingMutations.add({
    type,
    entity,
    payload,
    timestamp: new Date(),
  });
}

/**
 * Note: api.task.create.mutate is a hook and cannot be used inside this function directly.
 * This needs to be called from a component or a custom hook where trpc context is available,
 * or using a direct trpc client.
 */
export async function processMutationsQueue(trpc: any) {
  const mutations = await db.pendingMutations.toArray();
  if (mutations.length === 0) {
    return;
  }

  console.log(`Processing ${mutations.length} pending mutations...`);

  for (const mutation of mutations) {
    try {
      if (mutation.entity === "Task") {
        switch (mutation.type) {
          case "create":
            await trpc.task.create.mutate(mutation.payload);
            break;
          case "update":
            await trpc.task.update.mutate(mutation.payload);
            break;
          case "delete":
            await trpc.task.delete.mutate(mutation.payload);
            break;
        }
      }
      if (mutation.id) await db.pendingMutations.delete(mutation.id);
    } catch (error) {
      console.error("Error processing mutation:", mutation, error);
      break; 
    }
  }
}

// --- Online/Offline Detection and Sync Trigger ---
export function setupOfflineSync() {
  const syncOnOnline = () => {
    console.log("App is online. Syncing...");
    // Trigger sync via a component that has access to trpc client
  };

  if (typeof window !== "undefined") {
    window.addEventListener("online", syncOnOnline);
  }

  return () => {
    if (typeof window !== "undefined") {
      window.removeEventListener("online", syncOnOnline);
    }
  };
}
