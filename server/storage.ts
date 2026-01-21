import { db } from "./db";
import {
  calculations,
  type InsertCalculation,
  type Calculation,
} from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getCalculations(): Promise<Calculation[]>;
  createCalculation(calculation: InsertCalculation): Promise<Calculation>;
  clearCalculations(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getCalculations(): Promise<Calculation[]> {
    if (!db) {
      console.warn("Database not available");
      return [];
    }
    try {
      return await db.select().from(calculations).orderBy(desc(calculations.createdAt)).limit(50);
    } catch (error) {
      console.error("Failed to get calculations:", error);
      return [];
    }
  }

  async createCalculation(insertCalculation: InsertCalculation): Promise<Calculation> {
    if (!db) {
      throw new Error("Database not available");
    }
    const [calculation] = await db
      .insert(calculations)
      .values(insertCalculation)
      .returning();
    return calculation;
  }

  async clearCalculations(): Promise<void> {
    if (!db) {
      throw new Error("Database not available");
    }
    await db.delete(calculations);
  }
}

export const storage = new DatabaseStorage();
