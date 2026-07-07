import { prisma } from "../../utils/db"

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"))

  if (!Number.isInteger(id)) {
    throw createError({ statusCode: 400, statusMessage: "Identifiant de service invalide" })
  }

  const service = await prisma.service.findUnique({ where: { id } })

  if (!service) {
    throw createError({ statusCode: 404, statusMessage: "Service introuvable" })
  }

  return service
})
