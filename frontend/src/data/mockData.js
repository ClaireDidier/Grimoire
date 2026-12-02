export const extensions = [
  { id: "base", name: "Jeu de base" },
  { id: "foret", name: "Forêt des songes" },
  { id: "ile", name: "L’île aux merveilles" },
];

export const characters = [
  { id: "mira", name: "Mira", role: "Exploration", extension: "base", level: 4, location: "Place paisible", home: "Petite maison bleue", availability: "Vadrouille", emoji: "🧭", quests: 2, totalQuests: 5 },
  { id: "elio", name: "Élio", role: "Cuisine", extension: "base", level: 7, location: "Restaurant du village", home: "Maison du jardin", availability: "Restaurant", emoji: "🍲", quests: 4, totalQuests: 6 },
  { id: "luna", name: "Luna", role: "Jardinage", extension: "foret", level: 2, location: "Clairière", home: "Cabane perchée", availability: "Maison", emoji: "🌙", quests: 1, totalQuests: 4 },
  { id: "bastien", name: "Bastien", role: "Pêche", extension: "base", level: 9, location: "Plage tranquille", home: "Maison du phare", availability: "Indisponible", emoji: "🎣", quests: 5, totalQuests: 5 },
  { id: "iris", name: "Iris", role: "Minage", extension: "ile", level: 3, location: "Falaises dorées", home: "Villa ensoleillée", availability: "Vadrouille", emoji: "💎", quests: 1, totalQuests: 5 },
  { id: "noe", name: "Noé", role: "Jardinage", extension: "foret", level: 6, location: "Jardin paisible", home: "Maison des saisons", availability: "Maison", emoji: "🌱", quests: 3, totalQuests: 4 },
];

export const animals = [
  { id: "ecureuil-roux", name: "Écureuil roux", species: "Écureuils", biome: "Prairie", extension: "base", food: "Pomme", approach: "Approchez doucement", hours: "Toute la journée", feedsRequired: 2, fed: 1, availableToday: true, owned: false, emoji: "🐿️" },
  { id: "ecureuil-dore", name: "Écureuil doré", species: "Écureuils", biome: "Prairie", extension: "base", food: "Noisette", approach: "Approchez doucement", hours: "Matin", feedsRequired: 3, fed: 0, availableToday: false, owned: false, emoji: "🐿️" },
  { id: "serpent-sable", name: "Serpent des sables", species: "Serpents", biome: "Dunes", extension: "ile", food: "Scorpion", approach: "Avancez quand il se calme", hours: "Après-midi", feedsRequired: 3, fed: 2, availableToday: true, owned: false, emoji: "🐍" },
  { id: "serpent-vert", name: "Serpent émeraude", species: "Serpents", biome: "Oasis", extension: "ile", food: "Œuf", approach: "Approchez sans courir", hours: "Toute la journée", feedsRequired: 2, fed: 2, availableToday: false, owned: true, emoji: "🐍" },
  { id: "lapin-creme", name: "Lapin crème", species: "Lapins", biome: "Prairie", extension: "base", food: "Carotte", approach: "Suivez-le avant de l’approcher", hours: "Matin", feedsRequired: 2, fed: 0, availableToday: true, owned: false, emoji: "🐇" },
  { id: "tortue-bleue", name: "Tortue azur", species: "Tortues", biome: "Plage", extension: "base", food: "Algue", approach: "Attendez qu’elle sorte de sa carapace", hours: "Soir", feedsRequired: 3, fed: 1, availableToday: false, owned: false, emoji: "🐢" },
];

export const quests = [
  { id: "q-mira-1", characterId: "mira", title: "La boussole oubliée", detail: "Aidez Mira à retrouver un objet égaré.", solution: "Cherchez près du vieux pont, puis rapportez la boussole à Mira." },
  { id: "q-mira-2", characterId: "mira", title: "Un chemin à tracer", detail: "Préparez le matériel pour sa prochaine expédition.", solution: "Rassemblez trois planches et deux fleurs sauvages." },
  { id: "q-elio-1", characterId: "elio", title: "Le plat du jour", detail: "Échangez avec Élio autour d’une nouvelle recette.", solution: "Préparez une soupe aux herbes et apportez-la au restaurant." },
  { id: "q-luna-1", characterId: "luna", title: "Lumières dans la forêt", detail: "Aidez Luna à éclairer le sentier.", solution: "Placez trois lanternes le long du sentier de la clairière." },
  { id: "q-iris-1", characterId: "iris", title: "Éclats colorés", detail: "Trouvez quelques minéraux pour Iris.", solution: "Récoltez deux cristaux près des falaises dorées." },
];

export const dailyMissions = [
  { id: "chat", label: "Discuter avec un personnage" },
  { id: "garden", label: "Récolter les plantations" },
  { id: "fish", label: "Pêcher quelques poissons" },
  { id: "gift", label: "Offrir un cadeau apprécié" },
];

export const resources = [
  { id: "tomate", name: "Tomate", category: "Ingrédients", emoji: "🍅", price: 22, energy: 21, location: "Prairie" },
  { id: "basilic", name: "Basilic", category: "Ingrédients", emoji: "🌿", price: 25, energy: 21, location: "Prairie" },
  { id: "soupe", name: "Soupe du jardin", category: "Recettes", emoji: "🥣", price: 180, energy: 650, location: "Cuisine" },
  { id: "tarte", name: "Tarte aux fruits", category: "Recettes", emoji: "🥧", price: 220, energy: 700, location: "Cuisine" },
  { id: "carpe", name: "Carpe argentée", category: "Poissons", emoji: "🐟", price: 90, energy: 300, location: "Étang" },
  { id: "truite", name: "Truite des bois", category: "Poissons", emoji: "🐠", price: 80, energy: 250, location: "Rivière" },
  { id: "quartz", name: "Quartz rose", category: "Gemmes", emoji: "💎", price: 140, energy: null, location: "Falaises" },
  { id: "jade", name: "Jade", category: "Gemmes", emoji: "🟢", price: 180, energy: null, location: "Forêt" },
  { id: "ble", name: "Blé", category: "Cultures", emoji: "🌾", price: 3, energy: 19, location: "Prairie" },
  { id: "citrouille", name: "Citrouille", category: "Cultures", emoji: "🎃", price: 664, energy: 187, location: "Terres oubliées" },
];

export const tips = [
  { title: "Bien débuter", text: "Gardez quelques exemplaires de chaque ressource : elles peuvent servir aux quêtes et aux recettes." },
  { title: "Gérer son énergie", text: "Un repas préparé peut dépasser votre énergie de base et faciliter vos longues sessions de récolte." },
  { title: "Codes cadeaux", text: "Aucun code cadeau vérifié n’est renseigné dans ces données de démonstration." },
];
