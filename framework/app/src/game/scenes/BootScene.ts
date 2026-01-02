import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Preload any assets here if needed
        // For now, we'll just create a simple loading text
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;
        
        this.add.text(width / 2, height / 2, 'Loading...', {
            fontSize: '32px',
            color: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
    }

    create() {
        // Move to menu scene after a brief moment
        this.time.delayedCall(500, () => {
            this.scene.start('MenuScene');
        });
    }
}

