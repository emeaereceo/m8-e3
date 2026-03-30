import { Router } from "express";
import { login, register } from "../controllers/auth.controllers.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/login", (req, res) => {
  res.send("Prueba para login");
});

export default router;
