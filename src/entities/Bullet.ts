import Phaser from 'phaser';

export class Bullet extends Phaser.Physics.Arcade.Sprite {
  public damage: number = 1;
  public velocityY: number = 0;
  public isBossBullet: boolean = false;

  constructor(scene: Phaser.Scene, x: number, y: number, isBossBullet: boolean = false) {
    super(scene, x, y, '');
    
    this.isBossBullet = isBossBullet;
    // Create bullet graphics
    this.createBulletGraphics();
    
    scene.add.existing(this);
    scene.physics.add.existing(this);
    
    this.setDisplaySize(4, 12);
    this.setOrigin(0.5, 0.5);
    this.setActive(false);
    this.setVisible(false);
  }

  public createBulletGraphics(): void {
    const graphics = this.scene.add.graphics();
    
    if (this.isBossBullet) {
      // Red boss bullet
      graphics.fillStyle(0xff0000);
      graphics.fillRect(1, 0, 2, 12);
      
      graphics.fillStyle(0xff6666);
      graphics.fillRect(1.5, 2, 1, 8);
      
      graphics.fillStyle(0xff4444);
      graphics.fillRect(0.5, 1, 3, 10);
      
      graphics.generateTexture('bossBullet', 4, 12);
      this.setTexture('bossBullet');
    } else {
      // Yellow player bullet
      graphics.fillStyle(0xffff00);
      graphics.fillRect(1, 0, 2, 12);
      
      graphics.fillStyle(0xffffff);
      graphics.fillRect(1.5, 2, 1, 8);
      
      graphics.fillStyle(0xffff88);
      graphics.fillRect(0.5, 1, 3, 10);
      
      graphics.generateTexture('bullet', 4, 12);
      this.setTexture('bullet');
    }
    
    graphics.destroy();
  }

  fire(x: number, y: number, velocityY: number): void {
    this.setPosition(x, y);
    this.velocityY = velocityY;
    this.setVelocityY(velocityY);
    this.setActive(true);
    this.setVisible(true);
  }

  reset(): void {
    this.setActive(false);
    this.setVisible(false);
    this.setVelocityY(0);
  }

  update(): void {
    // Check if bullet is out of bounds
    if (this.y < -50 || this.y > 650) {
      this.reset();
    }
  }
}
