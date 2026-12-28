import { Router } from "express";
import { createPolicy, getAllPolicies, searchPolicies } from "../controllers/policy.controller.js"; 

const router = Router()

router.post("/create", createPolicy)
router.get("/getAll", getAllPolicies)
router.get("/searchPolicy", searchPolicies)
// router.get("/:id/chunks", getPolicyChunks)

export default router;