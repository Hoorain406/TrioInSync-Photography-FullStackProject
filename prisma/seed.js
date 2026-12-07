require("dotenv/config");
const { PrismaClient } = require("@prisma/client");
const { hash } = require("bcryptjs");
const prisma = new PrismaClient();

const entries = [
  ["golden-hour-quiet", "Golden Hour, Quietly", "Portraits", "Islamabad, Pakistan", "2026", "A soft portrait session shaped by late-afternoon light and an unhurried moment.", "photo-1534528741775-53994a69daeb", true],
  ["the-kind-of-love", "The Kind of Love", "Weddings", "Lahore, Pakistan", "2026", "An intimate celebration documented through quiet glances and warm light.", "photo-1519741497674-611481863552", true],
  ["form-and-feeling", "Form & Feeling", "Fashion", "Karachi, Pakistan", "2025", "A fashion story built around sculptural silhouettes and tactile fabrics.", "photo-1539109136881-3be0616acf4b", true],
  ["somewhere-slow", "Somewhere Slow", "Travel", "Hunza, Pakistan", "2025", "A visual diary of open roads and mountain air.", "photo-1464822759023-fed622ff2c3b", true],
  ["still-growing", "Still Growing", "Nature", "Murree, Pakistan", "2025", "A study of soft greens, changing weather, and the natural world.", "photo-1441974231531-c6227db76b6e", false],
  ["after-the-vows", "After the Vows", "Weddings", "Islamabad, Pakistan", "2025", "A wedding story focused on the calm after the ceremony.", "photo-1537633552985-df8429e8048b", false],
  ["soft-structure", "Soft Structure", "Fashion", "Lahore, Pakistan", "2025", "Clean lines, expressive styling, and natural light.", "photo-1529139574466-a303027c1d8b", false],
  ["the-open-road", "The Open Road", "Travel", "Skardu, Pakistan", "2024", "Quiet landscapes and small, unexpected moments along the way.", "photo-1500530855697-b586d89ba3ee", false],
  ["a-little-wild", "A Little Wild", "Nature", "Kaghan Valley, Pakistan", "2024", "A love letter to wild places, soft light, and untouched landscapes.", "photo-1472396961693-142e6e269027", false],
  ["the-gathering", "The Gathering", "Events", "Islamabad, Pakistan", "2024", "A creative gathering full of conversations, movement, and people.", "photo-1511795409834-ef04bbd61622", false],
  ["unposed", "Unposed", "Portraits", "Lahore, Pakistan", "2024", "Portraits that leave room for personality and natural expressions.", "photo-1524504388940-b1c1722653e1", false],
  ["the-small-details", "The Small Details", "Weddings", "Murree, Pakistan", "2024", "Flowers, textures, and handmade details around a meaningful day.", "photo-1464366400600-7168b8af9bc3", false],
  ["city-in-between", "City, In Between", "Travel", "Karachi, Pakistan", "2024", "Street corners and the small scenes that make a city personal.", "photo-1519608487953-e999c86e7455", false],
  ["earth-toned", "Earth Toned", "Fashion", "Islamabad, Pakistan", "2023", "A pared-back editorial with warm neutrals and considered styling.", "photo-1483985988355-763728e1935b", false],
  ["field-notes", "Field Notes", "Nature", "Nathia Gali, Pakistan", "2023", "A seasonal study of forest paths and mist before the rain.", "photo-1448375240586-882707db888b", false],
  ["the-long-table", "The Long Table", "Events", "Lahore, Pakistan", "2023", "A documentary-style collection celebrating food and togetherness.", "photo-1511795409834-ef04bbd61622", false],
  ["morning-light", "Morning Light", "Portraits", "Islamabad, Pakistan", "2023", "A calm portrait session with soft shadows and honest expression.", "photo-1508214751196-bcfd4ca60f91", false],
  ["wildflower-season", "Wildflower Season", "Nature", "Swat, Pakistan", "2023", "A celebration of color and the fleeting beauty of a season in bloom.", "photo-1490750967868-88aa4486c946", false],
  ["quiet-weekend", "A Quiet Weekend", "Portraits", "Faisalabad, Pakistan", "2024", "An easygoing family portrait session in soft afternoon light.", "photo-1511895426328-dc8714191300", false],
  ["after-the-rain", "After the Rain", "Travel", "Naran, Pakistan", "2025", "A misty mountain journey just after the clouds moved on.", "photo-1500534623283-312aade485b7", false]
];

async function main() {
  const [adminHash, photographerHash, clientHash] = await Promise.all([hash("Admin@123", 12), hash("Photo@123", 12), hash("User@123", 12)]);
  const admin = await prisma.user.upsert({ where: { email: "admin@test.com" }, update: { role: "ADMIN", passwordHash: adminHash }, create: { name: "Studio Admin", email: "admin@test.com", passwordHash: adminHash, role: "ADMIN" } });
  await prisma.user.upsert({ where: { email: "photographer@test.com" }, update: { role: "PHOTOGRAPHER", passwordHash: photographerHash }, create: { name: "Studio Photographer", email: "photographer@test.com", passwordHash: photographerHash, role: "PHOTOGRAPHER" } });
  const client = await prisma.user.upsert({ where: { email: "user@test.com" }, update: { role: "CLIENT", passwordHash: clientHash }, create: { name: "Sample Client", email: "user@test.com", passwordHash: clientHash, role: "CLIENT" } });
  for (const [slug, title, category, location, year, description, imageId, featured] of entries) {
    await prisma.photo.upsert({ where: { slug }, update: {}, create: { slug, title, category, location, year, description, image: `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=1800&q=85`, featured, authorId: admin.id } });
  }
  const services = [
    ["Portrait & personal branding", "A relaxed session that lets your personality lead, for yourself, your work, or a new chapter.", ["Planning call", "Up to 90 minutes", "Curated edited gallery"], "From PKR 18,000"],
    ["Wedding stories", "A documentary approach to the people, details, and feelings that make your day yours.", ["Timeline consultation", "Coverage options", "Private online gallery"], "From PKR 85,000"],
    ["Fashion & editorial", "Intentional imagery for designers, creatives, and brands with a point of view.", ["Creative direction", "Moodboard planning", "Usage discussed per brief"], "Custom quote"],
    ["Travel & lifestyle", "A visual story of a place, a journey, or everyday details worth remembering.", ["Location planning", "Half-day options", "Edited digital collection"], "From PKR 35,000"],
    ["Events & gatherings", "Warm, unobtrusive documentation of the people and atmosphere in the room.", ["Event planning notes", "Flexible coverage", "Edited highlights"], "From PKR 25,000"]
  ];
  for (const [name, description, includes, price] of services) await prisma.service.upsert({ where: { name }, update: {}, create: { name, description, includes, price } });
  const favorites = await prisma.photo.findMany({ take: 3, select: { id: true } });
  for (const photo of favorites) await prisma.photoFavorite.upsert({ where: { userId_photoId: { userId: client.id, photoId: photo.id } }, update: {}, create: { userId: client.id, photoId: photo.id } });
  console.log(`Seeded ${entries.length} photographs, ${services.length} services, and demo accounts.`);
}

main().catch(error => { console.error("Seed failed:", error.message); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
