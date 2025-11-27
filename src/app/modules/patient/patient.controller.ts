import { NextFunction, Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";
import pick from "../../helper/pick";
import httpStatus from 'http-status';
import { patientFilterableFields } from "./patient.constant";
import { PatientService } from "./patient.service";
import { IJWTPayload } from "../../types/common";

const getAllFromDB = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
   const filters = pick(req.query, patientFilterableFields)
    const options = pick(req.query, ["page", "limit", "sortBy", "sortOrder"])
   
    const result = await PatientService.getAllFromDB(filters, options);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Patient fetched successfully.",
      data: result,
    });
  }
);
const updateIntoDB = catchAsync(async (req: Request & { user?: IJWTPayload }, res: Response) => {
    const user = req.user;
    const result = await PatientService.updateIntoDB(user as IJWTPayload, req.body);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Patient updated successfully',
        data: result,
    });
});

const softDelete = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await PatientService.softDelete(id);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Patient deleted successfully',
        data: result,
    });
});
const getPatientByIdFromDB = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await PatientService.getPatientByIdFromDB(id);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Patient fetched successfully',
        data: result,
    });
});

export const PatientController = {
  getAllFromDB,
  updateIntoDB,
  softDelete,
  getPatientByIdFromDB
};
