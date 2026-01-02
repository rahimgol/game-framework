import Phaser from 'phaser';
import { GameConfig } from './GameConfig';
import { BootScene } from './scenes/BootScene';
import { MenuScene } from './scenes/MenuScene';
import { SetupScene } from './scenes/SetupScene';
import { GameScene } from './scenes/GameScene';

// Set up scenes
GameConfig.scene = [BootScene, MenuScene, SetupScene, GameScene];

// Initialize the game
const container = document.getElementById('game-container');
if (!container) {
    throw new Error('Game container element not found');
}

export default new Phaser.Game(GameConfig);
