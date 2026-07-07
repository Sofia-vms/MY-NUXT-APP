import { prisma } from "../utils/db"

export default defineEventHandler(async () => {
  return prisma.service.findMany({ orderBy: { id: "asc" } })
})
