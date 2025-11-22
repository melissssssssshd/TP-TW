const fs = require('fs').promises;
const path = require('path');

const LIKES_FILE = path.join(__dirname, 'likes.json');

// Charger les likes depuis le fichier
async function loadLikes() {
  try {
    const data = await fs.readFile(LIKES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // Si le fichier n'existe pas, retourner un objet vide
    if (error.code === 'ENOENT') {
      return {};
    }
    console.error('Erreur lors du chargement des likes:', error);
    return {};
  }
}

// Sauvegarder les likes dans le fichier
async function saveLikes(likes) {
  try {
    await fs.writeFile(LIKES_FILE, JSON.stringify(likes, null, 2));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des likes:', error);
  }
}

// Obtenir le nombre de likes d'un bouquet
async function getLikes(bouquetId) {
  const likes = await loadLikes();
  return likes[bouquetId] || { count: 0, likedBy: new Set() };
}

// Mettre à jour les likes d'un bouquet
async function updateLikes(bouquetId, userId, liked) {
  const likes = await loadLikes();
  
  if (!likes[bouquetId]) {
    likes[bouquetId] = { count: 0, likedBy: [] };
  }
  
  const bouquetLikes = likes[bouquetId];
  
  if (liked) {
    if (!bouquetLikes.likedBy.includes(userId)) {
      bouquetLikes.likedBy.push(userId);
      bouquetLikes.count = bouquetLikes.likedBy.length;
    }
  } else {
    const index = bouquetLikes.likedBy.indexOf(userId);
    if (index > -1) {
      bouquetLikes.likedBy.splice(index, 1);
      bouquetLikes.count = bouquetLikes.likedBy.length;
    }
  }
  
  await saveLikes(likes);
  return { count: bouquetLikes.count, liked: liked };
}

// Vérifier si un utilisateur a aimé un bouquet
async function hasLiked(bouquetId, userId) {
  const likes = await loadLikes();
  return likes[bouquetId]?.likedBy.includes(userId) || false;
}

module.exports = {
  getLikes,
  updateLikes,
  hasLiked,
  loadLikes
};
