import Phaser from 'phaser';
import { Player } from '../entities/Player';
import { Bullet } from '../entities/Bullet';
import { Boss } from '../entities/Boss';
import { Enemy } from '../entities/Enemy';

export class BossScene extends Phaser.Scene {
  private stars!: Phaser.GameObjects.Group;
  private player!: Player;
  private boss!: Boss;
  private playerBullets!: Phaser.GameObjects.Group;
  private bossBullets!: Phaser.GameObjects.Group;
  private minions!: Phaser.GameObjects.Group;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd: any;
  private score: number = 0;
  private energy: number = 100;
  private scoreText!: Phaser.GameObjects.Text;
  private energyText!: Phaser.GameObjects.Text;
  private bossHealthBar!: Phaser.GameObjects.Graphics;
  private phaseIndicator!: Phaser.GameObjects.Text;
  private victoryText!: Phaser.GameObjects.Text;
  private victoryTimer: number = 0;

  constructor() {
    super({ key: 'BossScene' });
  }

  init(data: { score: number; energy: number; level: number }): void {
    this.score = data.score || 0;
    this.energy = data.energy || 100;
  }

  create(): void {
    // Create animated stars
    this.createStars();
    
    this.player = new Player(this, 400, 550);
    this.boss = new Boss(this, 400, 100);
    
    // Create bullet groups
    this.playerBullets = this.add.group({
      classType: Bullet,
      maxSize: 15,
      runChildUpdate: true
    });
    
    this.bossBullets = this.add.group({
      classType: Bullet,
      maxSize: 50,
      runChildUpdate: true
    });
    
    // Create minions group
    this.minions = this.add.group({
      classType: Enemy,
      maxSize: 10,
      runChildUpdate: true
    });
    
    // Setup input
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = this.input.keyboard!.addKeys('W,A,S,D,SPACE');
    
    // Create UI
    this.createUI();
    
    // Setup collisions
    this.setupCollisions();
    
    this.cameras.main.setScroll(0, -600);
    this.tweens.add({
      targets: this.cameras.main,
      scrollY: 0,
      duration: 1000,
      ease: 'Power2.easeOut',
      onComplete: () => {
        this.startBossMovement();
      }
    });
  }

  update(time: number, delta: number): void {
    this.stars.children.entries.forEach((star) => {
      const starObj = star as Phaser.GameObjects.Rectangle;
      starObj.y += 0.5;
      
      if (starObj.y > 600) {
        starObj.y = -10;
        starObj.x = Phaser.Math.Between(0, 800);
      }
    });
    
    this.handleInput();
    this.player.update(time, delta);
    this.boss.update(time, delta);
    this.updateBossAttacks(time, delta);
    this.updateUI();
    this.updateBossBlinking();
    this.checkBossDefeat();
    
    if (this.victoryTimer > 0) {
      this.victoryTimer -= delta;
      if (this.victoryTimer <= 0) {
        this.showVictoryScreen();
      }
    }
  }

  private handleInput(): void {
    // Movement
    if (this.cursors.left.isDown || this.wasd.A.isDown) {
      this.player.setVelocityX(-this.player.speed);
    } else if (this.cursors.right.isDown || this.wasd.D.isDown) {
      this.player.setVelocityX(this.player.speed);
    } else {
      this.player.setVelocityX(0);
    }
    
    // Shooting
    if ((this.cursors.space.isDown || this.wasd.SPACE.isDown) && this.player.shoot()) {
      this.shoot();
    }
  }

  private shoot(): void {
    const bullet = this.playerBullets.get() as Bullet;
    if (bullet) {
      bullet.fire(this.player.x, this.player.y - 20, -500);
      bullet.setOrigin(0.5, 0.5);
      bullet.setActive(true);
      bullet.setVisible(true);
      
      const flash = this.add.rectangle(this.player.x, this.player.y - 15, 10, 10, 0xffffff);
      this.tweens.add({
        targets: flash,
        alpha: 0,
        duration: 100,
        onComplete: () => flash.destroy()
      });
    }
  }

  private startBossMovement(): void {
    // Boss moves in a sin wave pattern
    this.tweens.add({
      targets: this.boss,
      x: 200,
      duration: 3000,
      ease: 'Sine.easeInOut',
      yoyo: true,
      repeat: -1
    });
  }

  private updateBossAttacks(_time: number, delta: number): void {
    this.boss.attackTimer += delta;
    
    // Different attacks based on phase
    switch (this.boss.phase) {
      case 1:
        if (this.boss.attackTimer >= 1500) {
          this.tripleShot();
          this.boss.attackTimer = 0;
        }
        break;
      case 2:
        if (this.boss.attackTimer >= 2000) {
          this.spreadShot();
          this.boss.attackTimer = 0;
        }
        if (this.boss.attackTimer >= 10000) {
          this.spawnMinions();
          this.boss.attackTimer = 0;
        }
        break;
      case 3:
        if (this.boss.attackTimer >= 1000) {
          this.bulletHell();
          this.boss.attackTimer = 0;
        }
        break;
    }
  }

  private tripleShot(): void {
    const angles = [-15, 0, 15];
    angles.forEach(angle => {
      const bullet = this.bossBullets.get() as Bullet;
      if (bullet) {
        const radians = (angle * Math.PI) / 180;
        const velocityX = Math.sin(radians) * 200;
        const velocityY = Math.cos(radians) * 200;
        bullet.isBossBullet = true;
        bullet.createBulletGraphics();
        bullet.fire(this.boss.x, this.boss.y + 50, velocityY);
        bullet.setVelocityX(velocityX);
        bullet.setOrigin(0.5, 0.5);
        bullet.setActive(true);
        bullet.setVisible(true);
      }
    });
  }

  private spreadShot(): void {
    for (let i = 0; i < 8; i++) {
      const angle = (i * 360) / 8;
      const bullet = this.bossBullets.get() as Bullet;
      if (bullet) {
        const radians = (angle * Math.PI) / 180;
        const velocityX = Math.sin(radians) * 150;
        const velocityY = Math.cos(radians) * 150;
        bullet.isBossBullet = true;
        bullet.createBulletGraphics();
        bullet.fire(this.boss.x, this.boss.y + 50, velocityY);
        bullet.setVelocityX(velocityX);
        bullet.setOrigin(0.5, 0.5);
        bullet.setActive(true);
        bullet.setVisible(true);
      }
    }
  }

  private spawnMinions(): void {
    for (let i = 0; i < 3; i++) {
      const minion = this.minions.get() as Enemy;
      if (minion) {
        minion.setPosition(
          this.boss.x + (i - 1) * 100,
          this.boss.y + 100
        );
        minion.enemyType = 'fighter';
        minion.setupEnemyType();
        minion.createEnemyGraphics();
        minion.setActive(true);
        minion.setVisible(true);
      }
    }
  }

  private bulletHell(): void {
    for (let i = 0; i < 20; i++) {
      const angle = (i * 360) / 20 + this.time.now * 0.1;
      const bullet = this.bossBullets.get() as Bullet;
      if (bullet) {
        const radians = (angle * Math.PI) / 180;
        const velocityX = Math.sin(radians) * 100;
        const velocityY = Math.cos(radians) * 100;
        bullet.isBossBullet = true;
        bullet.createBulletGraphics();
        bullet.fire(this.boss.x, this.boss.y + 50, velocityY);
        bullet.setVelocityX(velocityX);
        bullet.setOrigin(0.5, 0.5);
        bullet.setActive(true);
        bullet.setVisible(true);
      }
    }
  }

  private setupCollisions(): void {
    // Player bullets vs boss
    this.physics.add.overlap(
      this.playerBullets,
      this.boss,
      this.handlePlayerBulletHitBoss,
      undefined,
      this
    );
    
    // Player bullets vs minions
    this.physics.add.overlap(
      this.playerBullets,
      this.minions,
      this.handlePlayerBulletHitMinion,
      undefined,
      this
    );
    
    // Boss bullets vs player
    this.physics.add.overlap(
      this.bossBullets,
      this.player,
      this.handleBossBulletHit,
      undefined,
      this
    );
    
    // Boss vs player
    this.physics.add.overlap(
      this.boss,
      this.player,
      this.handleBossPlayerCollision,
      undefined,
      this
    );
  }

  private handlePlayerBulletHitBoss(bullet: any, _boss: any): void {
    const bulletObj = bullet as Bullet;
    
    // Reset bullet
    bulletObj.reset();
    
    // Check for critical hit
    const isCrit = this.checkCriticalHit(bulletObj.x, bulletObj.y);
    
    // Damage boss
    this.boss.takeDamage(bulletObj.damage, isCrit);
    
    // Create explosion effect
    this.createExplosion(bulletObj.x, bulletObj.y);
    
    // Screen shake
    this.cameras.main.shake(100, 2);
  }

  private handlePlayerBulletHitMinion(bullet: any, minion: any): void {
    const bulletObj = bullet as Bullet;
    const minionObj = minion as Enemy;
    
    // Reset bullet
    bulletObj.reset();
    
    // Damage minion
    minionObj.takeDamage(bulletObj.damage);
    
    // Create explosion effect
    this.createExplosion(minionObj.x, minionObj.y);
    
    // Add score
    if (!minionObj.isAlive()) {
      this.score += minionObj.scoreValue;
      minionObj.die();
    }
  }

  private handleBossBulletHit(bullet: any, _player: any): void {
    const bulletObj = bullet as Bullet;
    
    bulletObj.reset();
    
    const damage = Phaser.Math.Between(1, 2);
    this.energy -= damage;
    if (this.energy < 0) this.energy = 0;
    
    this.cameras.main.shake(200, 5);
    
    if (this.energy <= 0) {
      this.gameOver();
    }
  }

  private handleBossPlayerCollision(_boss: any, _player: any): void {
    this.energy -= 5;
    if (this.energy < 0) this.energy = 0;
    
    this.cameras.main.shake(300, 10);
    
    if (this.energy <= 0) {
      this.gameOver();
    }
  }

  private checkCriticalHit(x: number, y: number): boolean {
    // Check if bullet hit a core point
    return this.boss.corePoints.some(core => {
      const distance = Phaser.Math.Distance.Between(x, y, core.x, core.y);
      return distance < 20;
    });
  }

  private createExplosion(x: number, y: number): void {
    // Create particle explosion
    for (let i = 0; i < 12; i++) {
      const particle = this.add.rectangle(x, y, 4, 4, 0xff6600);
      this.tweens.add({
        targets: particle,
        x: x + Phaser.Math.Between(-40, 40),
        y: y + Phaser.Math.Between(-40, 40),
        alpha: 0,
        scaleX: 0,
        scaleY: 0,
        duration: 800,
        onComplete: () => particle.destroy()
      });
    }
  }

  private createUI(): void {
    this.scoreText = this.add.text(20, 20, `Score: ${this.score}`, {
      fontSize: '24px',
      color: '#00ffff',
      fontFamily: 'Courier New'
    });
    
    this.energyText = this.add.text(720, 20, `Energy: ${Math.round(this.energy)}%`, {
      fontSize: '24px',
      color: '#00ff00',
      fontFamily: 'Courier New'
    });
    
    this.bossHealthBar = this.add.graphics();
    
    this.phaseIndicator = this.add.text(400, 50, 'Phase 1', {
      fontSize: '20px',
      color: '#ff0000',
      fontFamily: 'Courier New'
    }).setOrigin(0.5);
    
    this.victoryText = this.add.text(400, 300, '', {
      fontSize: '48px',
      color: '#00ff00',
      fontFamily: 'Courier New'
    }).setOrigin(0.5).setVisible(false);
  }

  private updateUI(): void {
    this.scoreText.setText(`Score: ${this.score}`);
    
    const energyColor = this.energy > 50 ? '#00ff00' : this.energy > 25 ? '#ffff00' : '#ff0000';
    this.energyText.setText(`Energy: ${Math.round(this.energy)}%`);
    this.energyText.setColor(energyColor);
    
    // Update boss health bar
    this.updateBossHealthBar();
    
    // Update phase indicator
    this.phaseIndicator.setText(`Phase ${this.boss.phase}`);
  }

  private updateBossHealthBar(): void {
    this.bossHealthBar.clear();
    
    const barWidth = 400;
    const barHeight = 20;
    const x = 200;
    const y = 80;
    
    this.bossHealthBar.fillStyle(0x333333);
    this.bossHealthBar.fillRect(x, y, barWidth, barHeight);
    
    const healthPercent = this.boss.hp / this.boss.maxHp;
    const healthColor = healthPercent > 0.5 ? 0x00ff00 : healthPercent > 0.25 ? 0xffff00 : 0xff0000;
    this.bossHealthBar.fillStyle(healthColor);
    this.bossHealthBar.fillRect(x, y, barWidth * healthPercent, barHeight);
    
    this.bossHealthBar.lineStyle(2, 0xffffff);
    this.bossHealthBar.strokeRect(x, y, barWidth, barHeight);
  }

  private updateBossBlinking(): void {
    const blinkSpeed = 0.1;
    const alpha = 0.5 + Math.sin(this.time.now * blinkSpeed) * 0.5;
    this.boss.setAlpha(alpha);
  }

  private checkBossDefeat(): void {
    if (!this.boss.isAlive() && this.victoryTimer === 0) {
      this.victoryText.setText('BOSS DEFEATED!\n+10000 BONUS');
      this.victoryText.setVisible(true);
      this.score += 10000;
      this.victoryTimer = 3000; // 3 seconds
      
      // Boss death animation
      this.cameras.main.shake(2000, 10);
      this.boss.die();
    }
  }

  private showVictoryScreen(): void {
    this.scene.start('MenuScene');
  }

  private gameOver(): void {
    this.scene.start('MenuScene');
  }

  private createStars(): void {
    this.stars = this.add.group();
    
    // Create 100 small white stars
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
