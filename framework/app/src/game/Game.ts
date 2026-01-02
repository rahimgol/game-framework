import Phaser from 'phaser';
import { GameConfig } from './GameConfig';
import { BootScene } from './scenes/BootScene';
import { MenuScene } from './scenes/MenuScene';
import { PlayScene } from './scenes/PlayScene';

// Set up scenes
GameConfig.scene = [BootScene, MenuScene, PlayScene];

// Initialize the game
const container = document.getElementById('game-container');
if (!container) {
    throw new Error('Game container element not found');
}

export default new Phaser.Game(GameConfig);
