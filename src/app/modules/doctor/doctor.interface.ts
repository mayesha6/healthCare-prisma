import { Gender } from "@prisma/client";

export type IDoctorUpdateInput = {
  email: string;
  contactNumber: string;
  gender: Gender;
  appointmentFee: number;
  name: string;
  address: string;
  registrationNumber: string;
  experience: number;
  qualification: string;
  currentWorkingPlace: string | null;
  designation: string | null;
  isDeleted: boolean;
  specialists: [
    {
      specialistId: string;
      isDeleted?: boolean;
    }
  ];
};
