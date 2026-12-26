import { Router } from "express";
import { createPolicy, getAllPolicies, getPolicyChunks } from "../controllers/policy.controller.js"; 

const router = Router()

router.post("/create", createPolicy)
router.get("/getAll", getAllPolicies)
router.get("/:id/chunks", getPolicyChunks)

export default router;