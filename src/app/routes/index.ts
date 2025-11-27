import express from 'express';
import { userRoutes } from '../modules/user/user.routes';
import { authRoutes } from '../modules/auth/auth.routes';
import { scheduleRoutes } from '../modules/schedule/schedule.routes';
import { doctorScheduleRoutes } from '../modules/doctorSchedule/doctorSchedule.routes';
import { SpecialistsRoutes } from '../modules/specialist/specialist.routes';
import { DoctorRoutes } from '../modules/doctor/doctor.routes';
import { patientRoutes } from '../modules/patient/patient.routes';
import { adminRoutes } from '../modules/admin/admin.routes';
import { AppointmentRoutes } from '../modules/appointment/appointment.routes';
import { ReviewRoutes } from '../modules/review/review.routes';
import { PrescriptionRoutes } from '../modules/prescription/prescription.routes';
import { MetaRoutes } from '../modules/meta/meta.routes';


const router = express.Router();

const moduleRoutes = [
    
    {
        path: '/user',
        route: userRoutes
    },
    {
        path: '/auth',
        route: authRoutes
    },
    {
        path: '/schedule',
        route: scheduleRoutes
    },
    {
        path: '/doctor-schedule',
        route: doctorScheduleRoutes
    },
    {
        path: '/specialists',
        route: SpecialistsRoutes
    },
    {
        path: '/doctor',
        route: DoctorRoutes
    },
    {
        path: '/patient',
        route: patientRoutes
    },
    {
        path: '/admin',
        route: adminRoutes
    },
    {
        path: '/appointment',
        route: AppointmentRoutes
    },
    {
        path: '/review',
        route: ReviewRoutes
    },
    {
        path: '/prescription',
        route: PrescriptionRoutes
    },
    {
        path: '/metadata',
        route: MetaRoutes
    },
];

moduleRoutes.forEach(route => router.use(route.path, route.route))

export default router;