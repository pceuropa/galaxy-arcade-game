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
    
    // Create different modern ship shapes for different enemy types
    switch (this.enemyType) {
      case 'grunt':
        // Basic enemy ship - angular design
        graphics.fillStyle(0x00ff00); // Green
        graphics.beginPath();
        graphics.moveTo(0, -15); // Top
        graphics.lineTo(-12, -5); // Left wing
        graphics.lineTo(-15, 5); // Left bottom
        graphics.lineTo(-8, 15); // Left body
        graphics.lineTo(8, 15); // Right body
        graphics.lineTo(15, 5); // Right bottom
        graphics.lineTo(12, -5); // Right wing
        graphics.closePath();
        graphics.fill();
        
        // Cockpit
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-3, -8, 6, 4);
        
        // Engine glow
        graphics.fillStyle(0x00cc00);
        graphics.fillRect(-4, 10, 3, 3);
        graphics.fillRect(1, 10, 3, 3);
        break;
        
      case 'fighter':
        // Advanced fighter - sleek design
        graphics.fillStyle(0xff0000); // Red
        graphics.beginPath();
        graphics.moveTo(0, -18); // Top point
        graphics.lineTo(-10, -8); // Left wing
        graphics.lineTo(-16, 2); // Left wing tip
        graphics.lineTo(-12, 12); // Left body
        graphics.lineTo(-6, 16); // Left engine
        graphics.lineTo(6, 16); // Right engine
        graphics.lineTo(12, 12); // Right body
        graphics.lineTo(16, 2); // Right wing tip
        graphics.lineTo(10, -8); // Right wing
        graphics.closePath();
        graphics.fill();
        
        // Cockpit
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-4, -10, 8, 5);
        
        // Wing details
        graphics.fillStyle(0xcc0000);
        graphics.fillRect(-8, -6, 4, 2);
        graphics.fillRect(4, -6, 4, 2);
        
        // Engine glow
        graphics.fillStyle(0xff6600);
        graphics.fillRect(-5, 12, 3, 3);
        graphics.fillRect(2, 12, 3, 3);
        break;
        
      case 'elite':
        // Elite ship - complex design
        graphics.fillStyle(0x8000ff); // Purple
        graphics.beginPath();
        graphics.moveTo(0, -20); // Top
        graphics.lineTo(-8, -12); // Left wing top
        graphics.lineTo(-16, -4); // Left wing middle
        graphics.lineTo(-20, 4); // Left wing bottom
        graphics.lineTo(-14, 12); // Left body
        graphics.lineTo(-8, 16); // Left engine
        graphics.lineTo(8, 16); // Right engine
        graphics.lineTo(14, 12); // Right body
        graphics.lineTo(20, 4); // Right wing bottom
        graphics.lineTo(16, -4); // Right wing middle
        graphics.lineTo(8, -12); // Right wing top
        graphics.closePath();
        graphics.fill();
        
        // Cockpit
        graphics.fillStyle(0xffffff);
        graphics.fillRect(-5, -12, 10, 6);
        
        // Wing details
        graphics.fillStyle(0x6000cc);
        graphics.fillRect(-12, -8, 6, 2);
        graphics.fillRect(6, -8, 6, 2);
        
        // Engine glow
        graphics.fillStyle(0xff00ff);
        graphics.fillRect(-6, 12, 4, 4);
        graphics.fillRect(2, 12, 4, 4);
        
        // Wing tips
        graphics.fillStyle(0xcc00ff);
        graphics.fillRect(-18, 2, 4, 2);
        graphics.fillRect(14, 2, 4, 2);
        break;
    }
    
    // Convert graphics to texture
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
