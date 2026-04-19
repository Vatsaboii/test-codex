import { Router } from "express";

import {
  createCredential,
  deleteCredential,
  getCredential,
  getCredentials,
  updateCredential
} from "../controllers/credentialController.js";

const router = Router();

router.post("/", createCredential);
router.get("/", getCredentials);
router.get("/:id", getCredential);
router.put("/:id", updateCredential);
router.delete("/:id", deleteCredential);

export default router;
