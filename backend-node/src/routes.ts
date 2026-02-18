import { Router } from "express";
import { auth } from "./middlewares/auth.js";
import { isSuperUser } from "./middlewares/isSuperUser.js";
import { uploadAvatar } from "./middlewares/uploadAvatar.js";
import { AccountsController } from "./modules/accounts/controllers/accounts.controller.js";

const router = Router();
const c = new AccountsController();

// Authentication
router.post("/auth/login", c.login);
router.post("/auth/logout", auth, c.logout);
router.post("/auth/google", c.googleAuth);
router.post("/auth/register", auth, isSuperUser, uploadAvatar.single("avatar"), c.register);

// Users admin
router.get("/admin/users", auth, isSuperUser, c.listUsers);
router.get("/admin/users/:id", auth, isSuperUser, c.getUser);
router.delete("/admin/users/:id", auth, isSuperUser, c.deleteUser);

// Me
router.get("/me", auth, c.me);

export default router;
