import { z } from "zod"
import { prisma } from "../utils/db"

const reservationSchema = z.object({
  serviceId: z.number().int().positive(),
  clientNom: z.string().trim().min(2, "Le nom doit contenir au moins 2 caractères").max(100),
  clientEmail: z.string().trim().email("Adresse email invalide"),
  clientTelephone: z.string().trim().min(6, "Numéro de téléphone invalide").max(20),
  date: z.string().trim().min(1, "La date est requise"),
  heure: z.string().trim().min(1, "L'heure est requise"),
  longueur: z.string().trim().max(50).optional(),
  acompte: z.number().positive().optional(),
})

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = reservationSchema.safeParse(body)

  if (!parsed.success) {
    throw createError({
      statusCode: 422,
      statusMessage: "Données de réservation invalides",
      data: parsed.error.flatten(),
    })
  }

  const service = await prisma.service.findUnique({ where: { id: parsed.data.serviceId } })

  if (!service) {
    throw createError({ statusCode: 404, statusMessage: "Service introuvable" })
  }

  const reservation = await prisma.reservation.create({
    data: {
      clientNom: parsed.data.clientNom,
      clientEmail: parsed.data.clientEmail,
      clientTelephone: parsed.data.clientTelephone,
      serviceId: parsed.data.serviceId,
      date: parsed.data.date,
      heure: parsed.data.heure,
      longueur: parsed.data.longueur,
      acompte: parsed.data.acompte ?? 20,
    },
    include: { service: true },
  })

  event.node.res.statusCode = 201
  return reservation
})
