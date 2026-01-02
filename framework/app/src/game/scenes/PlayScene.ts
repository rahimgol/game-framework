import Phaser from 'phaser';
import { Button } from '../../ui/Button';

export class PlayScene extends Phaser.Scene {
    private randomNumberText!: Phaser.GameObjects.Text;
    private currentNumber: number = 0;

    constructor() {
        super({ key: 'PlayScene' });
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Title
        this.add.text(width / 2, 100, 'Random Number Generator', {
            fontSize: '28px',
            color: '#ffffff',
            fontFamily: 'Arial',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        // Display area for random number
        this.randomNumberText = this.add.text(width / 2, height / 2 - 50, 'Click the button!', {
            fontSize: '48px',
            color: '#FFD700',
            fontFamily: 'Arial',
            fontWeight: 'bold'
        }).setOrigin(0.5);

        // Generate random number button
        const generateButton = new Button(this, width / 2, height / 2 + 100, 'Generate Number', {
            width: 250,
            height: 70,
            backgroundColor: 0x2196F3,
            textColor: '#ffffff',
            fontSize: '24px'
        });

        generateButton.on('pointerdown', () => {
            this.generateRandomNumber();
        });

        // Back to menu button
        const backButton = new Button(this, width / 2, height / 2 + 200, 'Back to Menu', {
            width: 200,
            height: 50,
            backgroundColor: 0x757575,
            textColor: '#ffffff',
            fontSize: '20px'
        });

        backButton.on('pointerdown', () => {
            this.scene.start('MenuScene');
        });
    }

    private generateRandomNumber() {
        // Generate a random number between 1 and 1000
        this.currentNumber = Phaser.Math.Between(1, 1000);
        
        // Update the text with animation
        this.tweens.add({
            targets: this.randomNumberText,
            scaleX: 1.2,
            scaleY: 1.2,
            duration: 150,
            yoyo: true,
            ease: 'Power2'
        });

        this.randomNumberText.setText(this.currentNumber.toString());
    }
}

