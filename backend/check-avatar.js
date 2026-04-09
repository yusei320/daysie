import { get } from './src/config/database.js';

async function checkAvatar() {
  try {
    const users = await get('SELECT id, name, email, avatar FROM users LIMIT 5');
    console.log('Utilisateurs et avatars:');
    console.log(JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Erreur:', error);
  }
  process.exit(0);
}

checkAvatar();
