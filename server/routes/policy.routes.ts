import { Router } from "express";
import { createPolicy, getAllPolicies } from "../controllers/policy.controller.js"; 

const router = Router()

router.post("/create", createPolicy)
router.post("/getAll", getAllPolicies)

export default router;