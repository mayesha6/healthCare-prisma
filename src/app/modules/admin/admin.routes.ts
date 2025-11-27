import express from "express";
import { auth } from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { AdminController } from "./admin.controller";

const router = express.Router();

router.get("/", AdminController.getAllFromDB);
router.get("/:id", AdminController.getAdminByIdFromDB);
router.patch("/:id", AdminController.updateIntoDB);
router.delete("/:id", auth(UserRole.ADMIN), AdminController.deleteFromDB);

export const adminRoutes = router;
