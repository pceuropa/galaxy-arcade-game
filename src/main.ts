import Phaser from 'phaser';
import { GameConfig } from './config/GameConfig';

// Initialize the game
const game = new Phaser.Game(GameConfig);

// Export for potential external access
export { game };
