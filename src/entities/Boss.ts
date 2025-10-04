import Phaser from 'phaser';

export type BossPhase = 1 | 2 | 3;

export class Boss extends Phaser.Physics.Arcade.Sprite {
  public hp: number = 100;
  public maxHp: number = 100;
  public phase: BossPhase = 1;
  public attackTimer: number = 0;
  public corePoints: Phaser.GameObjects.Sprite[] = [];
  public speed: number = 100;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, '');
    
    // Create boss graphics
    this.createBossGraphics();
    
    scene.add.existing(this);
    scene.physics.add.existing(this);
    
    this.setDisplaySize(150, 150);
    this.setOrigin(0.5, 0.5);
    this.setCollideWorldBounds(true);
    
    this.createCorePoints();
  }

  private createBossGraphics(): void {
    const graphics = this.scene.add.graphics();
    
    // Create boss ship shape (large, menacing)
    graphics.fillStyle(0x8b0000); // Dark red
    graphics.beginPath();
    graphics.moveTo(0, -75); // Top point
    graphics.lineTo(-60, -30); // Left wing
    graphics.lineTo(-75, 30); // Left bottom
    graphics.lineTo(-30, 60); // Left inner
    graphics.lineTo(30, 60); // Right inner
    graphics.lineTo(75, 30); // Right bottom
    graphics.lineTo(60, -30); // Right wing
    graphics.closePath();
    graphics.fill();
    
    // Add details
    graphics.fillStyle(0xff0000); // Brighter red
    graphics.fillRect(-20, -40, 40, 20); // Main body
    graphics.fillStyle(0xffffff); // White
    graphics.fillRect(-10, -30, 20, 10); // Cockpit
    
    // Convert graphics to texture
    graphics.generateTexture('boss', 150, 150);
    graphics.destroy();
    
    this.setTexture('boss');
  }

  private createCorePoints(): void {
    // Create 3 core points for critical hits
    for (let i = 0; i < 3; i++) {
      const core = this.scene.add.sprite(
        this.x + (i - 1) * 30,
        this.y,
        'core'
      );
      core.setDisplaySize(10, 10);
      core.setTint(0xff8000); // Orange
      this.corePoints.push(core);
    }
  }

  update(_time: number, delta: number): void {
    this.attackTimer += delta;
    this.updatePhase();
    this.updateCorePoints();
  }

  private updatePhase(): void {
    const hpPercent = (this.hp / this.maxHp) * 100;
    
    if (hpPercent > 70) {
      this.phase = 1;
      this.speed = 100;
    } else if (hpPercent > 30) {
      this.phase = 2;
      this.speed = 150;
    } else {
      this.phase = 3;
      this.speed = 200;
    }
  }

  private updateCorePoints(): void {
    // Update core point positions relative to boss
    this.corePoints.forEach((core, index) => {
      core.x = this.x + (index - 1) * 30;
      core.y = this.y;
      
      // Make cores flash every 2 seconds
      const flashTime = (this.scene.time.now * 0.002) % 2;
      core.setAlpha(flashTime < 1 ? 1 : 0.3);
    });
  }

  takeDamage(amount: number, isCrit: boolean = false): void {
    const damage = isCrit ? amount * 2 : amount;
    this.hp -= damage;
    if (this.hp < 0) this.hp = 0;
  }

  die(): void {
    // Destroy core points
    this.corePoints.forEach(core => core.destroy());
    this.destroy();
  }

  isAlive(): boolean {
    return this.hp > 0;
  }
}
