import { Admin, Prisma } from "@prisma/client";
import { IOptions, paginationHelper } from "../../helper/paginationHelper";
import { prisma } from "../../shared/prisma";
import { adminSearchableFields } from "./admin.constant";

const getAllFromDB = async (params: any, options: IOptions) => {
  const { page, limit, skip, sortBy, sortOrder } =
    paginationHelper.calculatePagination(options);

  const { searchTerm, ...filterData } = params;
  const andConditions: Prisma.AdminWhereInput[] = [
    {isDeleted: false}
  ];

  if (searchTerm) {
    andConditions.push({
      OR: adminSearchableFields.map((field) => ({
        [field]: {
          contains: searchTerm,
          mode: "insensitive",
        },
      })),
    });
  }

  if (Object.keys(filterData).length > 0) {
    andConditions.push({
      AND: Object.keys(filterData).map((key) => ({
        [key]: {
          equals: (filterData as any)[key],
        },
      })),
    });
  }

  const whereConditions: Prisma.AdminWhereInput =
    andConditions.length > 0
      ? {
          AND: andConditions,
        }
      : {};
  const result = await prisma.admin.findMany({
    skip,
    take: limit,
    where: whereConditions,
    orderBy: {
      [sortBy]: sortOrder,
    },
  });
  const total = await prisma.admin.count({
    where: whereConditions,
  });
  return {
    meta: {
      page,
      limit,
      total,
    },
    data: result,
  };
};
const updateIntoDB = async (
  id: string,
  payload: any
) => {
  const adminInfo = await prisma.admin.findUniqueOrThrow({
    where: {
      id,
    },
  });
const updatedData = await prisma.admin.update({
      where: {
        id: adminInfo.id,
      },
      data: payload,
    });

    return updatedData;
  

  
};
const deleteFromDB = async (id: string): Promise<Admin> => {
  const result = await prisma.admin.update({
    where: { id },
    data: { isDeleted: true },
  });
  return result;
};
const getAdminByIdFromDB = async (id: string) => {
  const result = await prisma.admin.findUniqueOrThrow({
    where:  {id} 
  });
  return result;
};

export const AdminService = {
  getAllFromDB,
  updateIntoDB,
  deleteFromDB,
  getAdminByIdFromDB
};
