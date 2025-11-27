import express from "express";
import { auth } from "../../middlewares/auth";
import { UserRole } from "@prisma/client";
import { PatientController } from "./patient.controller";

const router = express.Router();

router.get("/", PatientController.getAllFromDB);
router.get("/:id", PatientController.getPatientByIdFromDB);
router.patch("/:id", PatientController.updateIntoDB);
router.delete("/:id", auth(UserRole.ADMIN), PatientController.softDelete);

export const patientRoutes = router;
