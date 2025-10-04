import Phaser from 'phaser';

export type EnemyType = 'grunt' | 'fighter' | 'elite';

export class Enemy extends Phaser.Physics.Arcade.Sprite {
  public hp: number = 1;
  public maxHp: number = 1;
  public scoreValue: number = 10;
  public enemyType: EnemyType = 'grunt';
  public shootTimer: number = 0;
  public speed: number = 80;

  constructor(scene: Phaser.Scene, x: number, y: number, type: EnemyType) {
    super(scene, x, y, '');
    
    this.enemyType = type;
    this.setupEnemyType();
    this.createEnemyGraphics();
    
    scene.add.existing(this);
    scene.physics.add.existing(this);
    
    this.setOrigin(0.5, 0.5);
    this.setCollideWorldBounds(false);
  }

  public createEnemyGraphics(): void {
    const graphics = this.scene.add.graphics();
    
    switch (this.enemyType) {
      case 'grunt':
        // Basic enemy - more menacing design
        graphics.fillStyle(0x00aa00); // Darker green
        graphics.beginPath();
        graphics.moveTo(0, -18); // Top point
        graphics.lineTo(-14, -8); // Left wing
        graphics.lineTo(-18, 2); // Left wing tip
        graphics.lineTo(-12, 12); // Left body
        graphics.lineTo(-6, 16); // Left engine
        graphics.lineTo(6, 16); // Right engine
        graphics.lineTo(12, 12); // Right body
        graphics.lineTo(18, 2); // Right wing tip
        graphics.lineTo(14, -8); // Right wing
        graphics.closePath();
        graphics.fill();
        
        // Cockpit - more detailed
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-4, -10, 8, 6);
        graphics.fillStyle(0x00ff00);
        graphics.fillRect(-2, -8, 4, 2);
        
        // Engine glow - more prominent
        graphics.fillStyle(0x00ff00);
        graphics.fillRect(-6, 12, 4, 4);
        graphics.fillRect(2, 12, 4, 4);
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-4, 14, 2, 1);
        graphics.fillRect(4, 14, 2, 1);
        
        // Wing details
        graphics.fillStyle(0x008800);
        graphics.fillRect(-10, -6, 6, 2);
        graphics.fillRect(4, -6, 6, 2);
        break;
        
      case 'fighter':
        // Advanced fighter - more aggressive
        graphics.fillStyle(0xcc0000); // Darker red
        graphics.beginPath();
        graphics.moveTo(0, -20); // Top point
        graphics.lineTo(-12, -10); // Left wing
        graphics.lineTo(-18, 0); // Left wing tip
        graphics.lineTo(-14, 10); // Left body
        graphics.lineTo(-8, 16); // Left engine
        graphics.lineTo(8, 16); // Right engine
        graphics.lineTo(14, 10); // Right body
        graphics.lineTo(18, 0); // Right wing tip
        graphics.lineTo(12, -10); // Right wing
        graphics.closePath();
        graphics.fill();
        
        // Cockpit - more sophisticated
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-5, -12, 10, 7);
        graphics.fillStyle(0xff0000);
        graphics.fillRect(-3, -10, 6, 3);
        
        // Wing details - more complex
        graphics.fillStyle(0x990000);
        graphics.fillRect(-10, -8, 8, 3);
        graphics.fillRect(2, -8, 8, 3);
        graphics.fillStyle(0xff6600);
        graphics.fillRect(-8, -6, 4, 1);
        graphics.fillRect(4, -6, 4, 1);
        
        // Engine glow - more intense
        graphics.fillStyle(0xff4400);
        graphics.fillRect(-7, 12, 5, 5);
        graphics.fillRect(2, 12, 5, 5);
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-5, 14, 1, 1);
        graphics.fillRect(4, 14, 1, 1);
        
        // Wing tips
        graphics.fillStyle(0xff0000);
        graphics.fillRect(-16, -2, 4, 2);
        graphics.fillRect(12, -2, 4, 2);
        break;
        
      case 'elite':
        // Elite ship - most sophisticated design
        graphics.fillStyle(0x6600cc); // Darker purple
        graphics.beginPath();
        graphics.moveTo(0, -22); // Top point
        graphics.lineTo(-10, -14); // Left wing top
        graphics.lineTo(-18, -6); // Left wing middle
        graphics.lineTo(-22, 2); // Left wing bottom
        graphics.lineTo(-16, 10); // Left body
        graphics.lineTo(-10, 16); // Left engine
        graphics.lineTo(10, 16); // Right engine
        graphics.lineTo(16, 10); // Right body
        graphics.lineTo(22, 2); // Right wing bottom
        graphics.lineTo(18, -6); // Right wing middle
        graphics.lineTo(10, -14); // Right wing top
        graphics.closePath();
        graphics.fill();
        
        // Cockpit - most detailed
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-6, -14, 12, 8);
        graphics.fillStyle(0x8000ff);
        graphics.fillRect(-4, -12, 8, 4);
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-2, -10, 4, 2);
        
        // Wing details - most complex
        graphics.fillStyle(0x440099);
        graphics.fillRect(-14, -10, 8, 3);
        graphics.fillRect(6, -10, 8, 3);
        graphics.fillStyle(0xcc00ff);
        graphics.fillRect(-12, -8, 4, 1);
        graphics.fillRect(8, -8, 4, 1);
        
        // Engine glow - most intense
        graphics.fillStyle(0xff00ff);
        graphics.fillRect(-8, 12, 6, 6);
        graphics.fillRect(2, 12, 6, 6);
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-6, 14, 2, 2);
        graphics.fillRect(4, 14, 2, 2);
        
        // Wing tips - most prominent
        graphics.fillStyle(0xcc00ff);
        graphics.fillRect(-20, 0, 6, 3);
        graphics.fillRect(14, 0, 6, 3);
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-18, 1, 2, 1);
        graphics.fillRect(16, 1, 2, 1);
        
        // Central detail
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-2, -20, 4, 4);
        break;
    }
    
    const textureKey = `enemy_${this.enemyType}`;
    graphics.generateTexture(textureKey, 40, 40);
    graphics.destroy();
    
    this.setTexture(textureKey);
  }

  public setupEnemyType(): void {
    switch (this.enemyType) {
      case 'grunt':
        this.hp = 1;
        this.maxHp = 1;
        this.scoreValue = 10;
        this.speed = 80;
        this.setTint(0x00ff00); // Green
        this.setDisplaySize(30, 30);
        break;
      case 'fighter':
        this.hp = 2;
        this.maxHp = 2;
        this.scoreValue = 25;
        this.speed = 100;
        this.setTint(0xff0000); // Red
        this.setDisplaySize(35, 35);
        break;
      case 'elite':
        this.hp = 3;
        this.maxHp = 3;
        this.scoreValue = 50;
        this.speed = 120;
        this.setTint(0x8000ff); // Purple
        this.setDisplaySize(40, 40);
        break;
    }
  }

  update(_time: number, delta: number): void {
    // Update shoot timer for fighters and elites
    if (this.enemyType === 'fighter' || this.enemyType === 'elite') {
      this.shootTimer += delta;
    }
  }

  takeDamage(amount: number): void {
    this.hp -= amount;
    if (this.hp < 0) this.hp = 0;
  }

  shoot(): boolean {
    const shootInterval = this.enemyType === 'elite' ? 2000 : 4000;
    if (this.shootTimer >= shootInterval) {
      this.shootTimer = 0;
      return true;
    }
    return false;
  }

  die(): void {
    this.destroy();
  }

  isAlive(): boolean {
    return this.hp > 0;
  }
}
