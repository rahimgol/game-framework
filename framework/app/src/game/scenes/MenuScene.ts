import Phaser from 'phaser';
import { Button } from '../../ui/Button';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Title
        this.add.text(width / 2, height / 2 - 100, 'Random Number Game', {
            fontSize: '36px',
            color: '#ffffff',
            fontFamily: 'Arial',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        // Start button
        const startButton = new Button(this, width / 2, height / 2 + 50, 'Start Game', {
            width: 200,
            height: 60,
            backgroundColor: 0x4CAF50,
            textColor: '#ffffff',
            fontSize: '24px'
        });

        startButton.on('pointerdown', () => {
            this.scene.start('PlayScene');
        });
    }
}

