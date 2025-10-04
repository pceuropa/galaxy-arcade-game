import Phaser from 'phaser';

export class MenuScene extends Phaser.Scene {
  private stars!: Phaser.GameObjects.Group;

  constructor() {
    super({ key: 'MenuScene' });
  }

  create(): void {
    // Create animated stars
    this.createStars();
    
    this.add.text(400, 200, 'GALAXY ARCADE', {
      fontSize: '48px',
      color: '#00ffff',
      fontFamily: 'Courier New'
    }).setOrigin(0.5);
    
    this.add.text(400, 300, 'Press SPACE to start', {
      fontSize: '24px',
      color: '#ffffff',
      fontFamily: 'Courier New'
    }).setOrigin(0.5);
    
    this.add.text(400, 350, 'Arrow Keys = Move | SPACE = Shoot | V = Rocket', {
      fontSize: '16px',
      color: '#cccccc',
      fontFamily: 'Courier New'
    }).setOrigin(0.5);
    
    this.add.text(400, 450, 'Created by Pascal Marguzewicz', {
      fontSize: '18px',
      color: '#00ffff',
      fontFamily: 'Courier New'
    }).setOrigin(0.5);
    
    this.add.text(400, 480, 'Version 0.0.1', {
      fontSize: '14px',
      color: '#888888',
      fontFamily: 'Courier New'
    }).setOrigin(0.5);
    
    this.cameras.main.setScroll(0, -600);
    this.tweens.add({
      targets: this.cameras.main,
      scrollY: 0,
      duration: 1000,
      ease: 'Power2.easeOut'
    });
    
    // Start input
    this.input.keyboard?.on('keydown-SPACE', () => {
      this.scene.start('GameScene');
    });
  }

  update(): void {
    // Animate stars
    this.stars.children.entries.forEach((star) => {
      const starObj = star as Phaser.GameObjects.Rectangle;
      starObj.y += 0.5;
      
      if (starObj.y > 600) {
        starObj.y = -10;
        starObj.x = Phaser.Math.Between(0, 800);
      }
    });
  }

  private createStars(): void {
    this.stars = this.add.group();
    
    for (let i = 0; i < 100; i++) {
      const star = this.add.rectangle(
        Phaser.Math.Between(0, 800),
        Phaser.Math.Between(0, 600),
        1,
        1,
        0xffffff
      );
      this.stars.add(star);
    }
  }
}
