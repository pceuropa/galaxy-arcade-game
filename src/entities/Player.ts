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
    const graphics = this.scene.add.graphics();
    
    // Main body - sleek fighter design
    graphics.fillStyle(0x0066cc); // Deep blue
    graphics.beginPath();
    graphics.moveTo(0, -20); // Top point
    graphics.lineTo(-14, -10); // Left wing top
    graphics.lineTo(-20, 0); // Left wing middle
    graphics.lineTo(-16, 10); // Left wing bottom
    graphics.lineTo(-8, 18); // Left body
    graphics.lineTo(8, 18); // Right body
    graphics.lineTo(16, 10); // Right wing bottom
    graphics.lineTo(20, 0); // Right wing middle
    graphics.lineTo(14, -10); // Right wing top
    graphics.closePath();
    graphics.fill();
    
    // Cockpit - larger and more detailed
    graphics.fillStyle(0xffffff); // White
    graphics.fillRect(-6, -14, 12, 8);
    graphics.fillStyle(0x00aaff); // Light blue
    graphics.fillRect(-4, -12, 8, 4);
    
    // Engine glow - more prominent
    graphics.fillStyle(0x00ffff); // Cyan
    graphics.fillRect(-8, 14, 6, 6);
    graphics.fillRect(2, 14, 6, 6);
    graphics.fillStyle(0xffffff); // White core
    graphics.fillRect(-6, 16, 2, 2);
    graphics.fillRect(4, 16, 2, 2);
    
    // Wing details - more sophisticated
    graphics.fillStyle(0x004499); // Darker blue
    graphics.fillRect(-12, -8, 8, 3);
    graphics.fillRect(4, -8, 8, 3);
    graphics.fillStyle(0x00aaff); // Light blue accents
    graphics.fillRect(-10, -6, 4, 1);
    graphics.fillRect(6, -6, 4, 1);
    
    // Nose detail
    graphics.fillStyle(0xffffff); // White
    graphics.fillRect(-2, -18, 4, 4);
    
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
