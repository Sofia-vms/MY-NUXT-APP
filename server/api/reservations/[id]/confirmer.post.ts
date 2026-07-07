import { prisma } from "../../../utils/db"

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"))

  if (!Number.isInteger(id)) {
    throw createError({ statusCode: 400, statusMessage: "Identifiant de réservation invalide" })
  }

  const existing = await prisma.reservation.findUnique({ where: { id } })

  if (!existing) {
    throw createError({ statusCode: 404, statusMessage: "Réservation introuvable" })
  }

  const reservation = await prisma.reservation.update({
    where: { id },
    data: { statut: "CONFIRMEE" },
    include: { service: true },
  })

  return reservation
})
