import Phaser from 'phaser';
import { Button } from '../../ui/Button';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Create card background
        const cardBg = this.add.rectangle(width / 2, height / 2, width - 40, height - 80, 0x1e293b, 0.95);
        cardBg.setStrokeStyle(1, 0xffffff, 0.1);

        // Title
        const title = this.add.text(width / 2, height / 2 - 120, '🕵️ Spy Game', {
            fontSize: '48px',
            color: '#f1f5f9',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Pulse animation
        this.tweens.add({
            targets: title,
            scaleX: 1.05,
            scaleY: 1.05,
            duration: 2000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.add.text(width / 2, height / 2 - 60, 'The Ultimate Social Deduction Game', {
            fontSize: '18px',
            color: '#cbd5e1',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        }).setOrigin(0.5);

        // Start button
        const startButton = new Button(this, width / 2, height / 2 + 60, '🚀 Start Game', {
            width: 300,
            height: 60,
            backgroundColor: 0x6366f1,
            textColor: '#ffffff',
            fontSize: '20px'
        });

        startButton.on('pointerdown', () => {
            this.scene.start('SetupScene');
        });
    }
}
