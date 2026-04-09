import { get, run } from './src/config/database.js';

async function testAvatarUpdate() {
  try {
    // Mettre à jour manuellement l'avatar pour l'utilisateur test
    const avatarUrl = '/uploads/avatars/avatar-1775746472593-276574046.jpg';
    
    await run(
      'UPDATE users SET avatar = ?, updated_at = CURRENT_TIMESTAMP WHERE id = 1',
      [avatarUrl]
    );
    
    console.log('Avatar mis à jour manuellement pour l\'utilisateur 1');
    
    // Vérifier la mise à jour
    const user = await get('SELECT id, name, email, avatar FROM users WHERE id = 1');
    console.log('Utilisateur après mise à jour:', user);
    
  } catch (error) {
    console.error('Erreur:', error);
  }
  process.exit(0);
}

testAvatarUpdate();
