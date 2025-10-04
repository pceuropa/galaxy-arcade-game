import Phaser from 'phaser';

export class Rocket extends Phaser.Physics.Arcade.Sprite {
  public damage: number = 3;
  public velocityY: number = 0;
  public explosionRadius: number = 50;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, '');
    
    this.createRocketGraphics();
    
    scene.add.existing(this);
    scene.physics.add.existing(this);
    
    this.setDisplaySize(8, 20);
    this.setOrigin(0.5, 0.5);
    this.setActive(false);
    this.setVisible(false);
  }

  private createRocketGraphics(): void {
    const graphics = this.scene.add.graphics();
    
    graphics.fillStyle(0xff6600);
    graphics.fillRect(2, 0, 4, 20);
    
    graphics.fillStyle(0xffffff);
    graphics.fillRect(3, 2, 2, 16);
    
    graphics.fillStyle(0xff0000);
    graphics.fillRect(1, 18, 6, 2);
    
    graphics.generateTexture('rocket', 8, 20);
    graphics.destroy();
    
    this.setTexture('rocket');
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
    if (this.y < -50 || this.y > 1250) {
      this.reset();
    }
  }

  explode(): void {
    this.scene.events.emit('rocketExplode', this.x, this.y, this.explosionRadius);
    this.reset();
  }
}
