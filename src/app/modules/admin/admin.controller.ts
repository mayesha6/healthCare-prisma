import { NextFunction, Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";
import pick from "../../helper/pick";
import httpStatus from 'http-status';
import { AdminService } from "./admin.service";
import { adminFilterableFields } from "./admin.constant";

const getAllFromDB = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
   const filters = pick(req.query, adminFilterableFields)
    const options = pick(req.query, ["page", "limit", "sortBy", "sortOrder"])
   
    const result = await AdminService.getAllFromDB(filters, options);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Admin fetched successfully.",
      data: result,
    });
  }
);
const updateIntoDB = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const {id} = req.params
       const result = await AdminService.updateIntoDB(id, req.body);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Updated admin's data successfully.",
      data: result,
    });
  }
);

const deleteFromDB = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await AdminService.deleteFromDB(id);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Admin deleted successfully',
        data: result,
    });
});
const getAdminByIdFromDB = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await AdminService.getAdminByIdFromDB(id);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'Admin fetched successfully',
        data: result,
    });
});

export const AdminController = {
  getAllFromDB,
  updateIntoDB,
  deleteFromDB,
  getAdminByIdFromDB
};
