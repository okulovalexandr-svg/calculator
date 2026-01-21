import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/health", async (req, res) => {
    res.json({ status: "ok", database: db ? "connected" : "not configured" });
  });

  app.get(api.calculations.list.path, async (req, res) => {
    try {
      const history = await storage.getCalculations();
      res.json(history);
    } catch (error) {
      console.error("Error fetching calculations:", error);
      res.json([]);
    }
  });

  app.post(api.calculations.create.path, async (req, res) => {
    try {
      const input = api.calculations.create.input.parse(req.body);
      const calculation = await storage.createCalculation(input);
      res.status(201).json(calculation);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Error creating calculation:", err);
      res.status(500).json({ message: "Database error" });
    }
  });

  app.delete(api.calculations.clear.path, async (req, res) => {
    try {
      await storage.clearCalculations();
      res.status(204).send();
    } catch (error) {
      console.error("Error clearing calculations:", error);
      res.status(500).json({ message: "Database error" });
    }
  });

  if (db) {
    try {
      const existing = await storage.getCalculations();
      if (existing.length === 0) {
        await storage.createCalculation({ expression: "2 + 2", result: "4" });
        await storage.createCalculation({ expression: "10 * 5", result: "50" });
        await storage.createCalculation({ expression: "sqrt(16)", result: "4" });
        console.log("Seeded initial calculations");
      }
    } catch (error) {
      console.warn("Could not seed initial data:", error);
    }
  }

  return httpServer;
}
