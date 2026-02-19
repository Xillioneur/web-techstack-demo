import Dexie, { type EntityTable } from "dexie";
import type { Task } from "@prisma/client";

/**
 * Interface for a Task in Dexie, mirroring the Prisma Task model.
 */
interface DexieTask extends Omit<Task, "createdAt" | "updatedAt" | "dueDate"> {
  createdAt: Date;
  updatedAt: Date;
  dueDate: Date | null;
}

/**
 * Interface for a Pending Mutation.
 */
interface PendingMutation {
  id?: number;
  type: "create" | "update" | "delete";
  entity: "Task";
  payload: any;
  timestamp: Date;
}

class LuminaTasksDB extends Dexie {
  tasks!: EntityTable<DexieTask, "id">;
  pendingMutations!: EntityTable<PendingMutation, "id">;

  constructor() {
    super("LuminaTasksDB");
    this.version(1).stores({
      tasks: "++id, title, status, priority, dueDate, userId",
      pendingMutations: "++id, timestamp, type, entity",
    });
  }
}

export const db = new LuminaTasksDB();
