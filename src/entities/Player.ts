import Phaser from 'phaser';

export class Player extends Phaser.Physics.Arcade.Sprite {
  public hp: number = 3;
  public maxHp: number = 3;
  public shootCooldown: number = 0;
  public speed: number = 300;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, '');
    
    // Create player graphics
    this.createPlayerGraphics();
    
    scene.add.existing(this);
    scene.physics.add.existing(this);
    
    this.setDisplaySize(40, 40);
    this.setOrigin(0.5, 0.5);
    this.setCollideWorldBounds(true);
  }

  private createPlayerGraphics(): void {
    // Create a modern spaceship shape
    const graphics = this.scene.add.graphics();
    
    // Main body (more detailed)
    graphics.fillStyle(0x00aaff); // Blue
    graphics.beginPath();
    graphics.moveTo(0, -18); // Top point
    graphics.lineTo(-12, -8); // Left wing top
    graphics.lineTo(-18, 8); // Left wing bottom
    graphics.lineTo(-8, 16); // Left body
    graphics.lineTo(8, 16); // Right body
    graphics.lineTo(18, 8); // Right wing bottom
    graphics.lineTo(12, -8); // Right wing top
    graphics.closePath();
    graphics.fill();
    
    // Add details
    graphics.fillStyle(0xffffff); // White cockpit
    graphics.fillRect(-4, -12, 8, 6);
    
    // Engine glow
    graphics.fillStyle(0x00ffff); // Cyan
    graphics.fillRect(-6, 12, 4, 4);
    graphics.fillRect(2, 12, 4, 4);
    
    // Wing details
    graphics.fillStyle(0x0088cc); // Darker blue
    graphics.fillRect(-10, -6, 6, 2);
    graphics.fillRect(4, -6, 6, 2);
    
    // Convert graphics to texture
    graphics.generateTexture('player', 40, 40);
    graphics.destroy();
    
    this.setTexture('player');
  }

  update(_time: number, delta: number): void {
    // Update shoot cooldown
    if (this.shootCooldown > 0) {
      this.shootCooldown -= delta;
    }
  }

  shoot(): boolean {
    if (this.shootCooldown <= 0) {
      this.shootCooldown = 250; // 0.25 seconds
      return true;
    }
    return false;
  }

  takeDamage(amount: number = 1): void {
    this.hp -= amount;
    if (this.hp < 0) this.hp = 0;
  }

  isAlive(): boolean {
    return this.hp > 0;
  }
}
