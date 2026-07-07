import { prisma } from "../../utils/db"

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"))

  if (!Number.isInteger(id)) {
    throw createError({ statusCode: 400, statusMessage: "Identifiant de réservation invalide" })
  }

  const reservation = await prisma.reservation.findUnique({
    where: { id },
    include: { service: true },
  })

  if (!reservation) {
    throw createError({ statusCode: 404, statusMessage: "Réservation introuvable" })
  }

  return reservation
})
