import "dotenv/config"
import { PrismaMariaDb } from "@prisma/adapter-mariadb"
import { PrismaClient } from "@prisma/client"

const adapter = new PrismaMariaDb({
  host: "localhost",
  port: 3306,
  user: "poppinhair",
  password: "",
  database: "poppin_hair",
})

const prisma = new PrismaClient({ adapter })

const services = [
  { nom: "Knotless French curls", description: "Cette coiffure est disponible uniquement avec l'épaisseur 'fines'.", prixMin: 80, prixMax: 110, duree: 240, image: "/photo1.jpg", categorie: "Tresses" },
  { nom: "Passion twist", description: "Tresses passion twists élégantes et protectrices.", prixMin: 70, prixMax: 100, duree: 180, image: "/photo2.jpg", categorie: "Twists" },
  { nom: "Fulani sew in (tissage)", description: "Tissage fulani avec tresses collées.", prixMin: 100, prixMax: 150, duree: 300, image: "/photo3.jpg", categorie: "Tissage" },
  { nom: "Fulani invisible locs", description: "Locks invisibles style Fulani.", prixMin: 120, prixMax: 180, duree: 360, image: "/photo4.jpg", categorie: "Locks" },
  { nom: "Vanilles classique/Marley twist", description: "Vanilles ou Marley twists classiques.", prixMin: 60, prixMax: 90, duree: 180, image: "/photo5.jpg", categorie: "Twists" },
  { nom: "Bora bora braids", description: "Tresses Bora Bora tendance.", prixMin: 90, prixMax: 130, duree: 240, image: "/photo6.jpg", categorie: "Tresses" },
  { nom: "Box braids", description: "Tresses box braids classiques, protection et style.", prixMin: 80, prixMax: 120, duree: 300, image: "/photo7.png", categorie: "Tresses" },
  { nom: "Crochet braids", description: "Pose rapide et polyvalente avec la technique crochet.", prixMin: 50, prixMax: 80, duree: 120, image: "/photo8.jpg", categorie: "Tresses" },
  { nom: "Cornrows", description: "Tresses collées plaquées, design personnalisable.", prixMin: 40, prixMax: 70, duree: 120, image: "/photo11.jpg", categorie: "Tresses" },
  { nom: "Goddess braids", description: "Tresses bohèmes avec extensions ondulées.", prixMin: 70, prixMax: 110, duree: 180, image: "/photo12.jpg", categorie: "Tresses" },
  { nom: "Faux locs", description: "Look locks temporaire sans engagement.", prixMin: 100, prixMax: 150, duree: 300, image: "/background.jpg", categorie: "Locks" },
  { nom: "Senegalese twists", description: "Twists sénégalaises élégantes et durables.", prixMin: 80, prixMax: 120, duree: 240, image: "/background.jpg", categorie: "Twists" },
]

async function main() {
  await prisma.reservation.deleteMany()
  await prisma.service.deleteMany()
  await prisma.$executeRawUnsafe("ALTER TABLE reservations AUTO_INCREMENT = 1")
  await prisma.$executeRawUnsafe("ALTER TABLE services AUTO_INCREMENT = 1")
  await prisma.service.createMany({ data: services })
  console.log(`${services.length} services insérés.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
