import Phaser from 'phaser';

interface ButtonOptions {
    width?: number;
    height?: number;
    backgroundColor?: number;
    textColor?: string;
    fontSize?: string;
    fontFamily?: string;
}

export class Button {
    public background!: Phaser.GameObjects.Rectangle;
    public text!: Phaser.GameObjects.Text;
    private scene: Phaser.Scene;
    private defaultScale: number = 1;
    private hoverScale: number = 1.05;
    private pressedScale: number = 0.95;
    private clickCallback?: () => void;
    private isDisabled: boolean = false;

    constructor(
        scene: Phaser.Scene,
        x: number,
        y: number,
        label: string,
        options: ButtonOptions = {}
    ) {
        this.scene = scene;

        const {
            width = 200,
            height = 50,
            backgroundColor = 0x4CAF50,
            textColor = '#ffffff',
            fontSize = '20px',
            fontFamily = 'Arial'
        } = options;

        // Create background rectangle
        this.background = scene.add.rectangle(x, y, width, height, backgroundColor);
        this.background.setStrokeStyle(2, 0xffffff, 0.3);
        this.background.setOrigin(0.5);
        this.background.setInteractive({ useHandCursor: true });

        // Create text
        this.text = scene.add.text(x, y, label, {
            fontSize: fontSize,
            color: textColor,
            fontFamily: fontFamily,
            align: 'center'
        });
        this.text.setOrigin(0.5);
        this.text.setDepth(1); // Make sure text is above rectangle
        // Text is not interactive by default, so clicks will pass through to the rectangle

        // Make background interactive
        this.background.on('pointerover', () => {
            this.scene.tweens.add({
                targets: [this.background, this.text],
                scaleX: this.hoverScale,
                scaleY: this.hoverScale,
                duration: 100,
                ease: 'Power2'
            });
        });

        this.background.on('pointerout', () => {
            this.scene.tweens.add({
                targets: [this.background, this.text],
                scaleX: this.defaultScale,
                scaleY: this.defaultScale,
                duration: 100,
                ease: 'Power2'
            });
        });

        this.background.on('pointerdown', () => {
            if (this.isDisabled) return;
            
            this.scene.tweens.add({
                targets: [this.background, this.text],
                scaleX: this.pressedScale,
                scaleY: this.pressedScale,
                duration: 50,
                ease: 'Power2'
            });
            
            // Call the click callback if set
            if (this.clickCallback) {
                this.clickCallback();
            }
        });

        this.background.on('pointerup', () => {
            this.scene.tweens.add({
                targets: [this.background, this.text],
                scaleX: this.hoverScale,
                scaleY: this.hoverScale,
                duration: 50,
                ease: 'Power2'
            });
        });
    }

    // Event emitter methods for compatibility
    on(event: string, callback: () => void) {
        if (event === 'pointerdown') {
            this.clickCallback = callback;
        }
    }

    // Method to disable the button
    disable() {
        this.isDisabled = true;
        this.background.disableInteractive();
        this.background.setAlpha(0.5);
        this.text.setAlpha(0.5);
    }

    // Method to enable the button
    enable() {
        this.isDisabled = false;
        this.background.setInteractive({ useHandCursor: true });
        this.background.setAlpha(1);
        this.text.setAlpha(1);
    }

    // Method to destroy the button
    destroy() {
        this.background.destroy();
        this.text.destroy();
    }
}
