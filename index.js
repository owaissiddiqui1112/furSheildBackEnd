import express from "express";

// ✅ Import all route modules
import petRoutes from "./petRoutes.js";
import healthRoutes from "./healthRoutes.js";
import appointmentRoutes from "./appointmentRoutes.js";
import productRoutes from "./productRoutes.js";
import orderRoutes from "./orderRoutes.js";
import adoptionRoutes from "./adoptionRoutes.js";

const router = express.Router();

// ✅ Mount routes with prefixes
router.use("/pets", petRoutes);             // All pet-related APIs
router.use("/health", healthRoutes);        // Health records APIs
router.use("/appointments", appointmentRoutes); // Vet appointments
router.use("/products", productRoutes);     // Product catalog APIs
router.use("/orders", orderRoutes);         // Orders / Cart APIs
router.use("/adoptions", adoptionRoutes);   // Pet adoption APIs

export default router;
