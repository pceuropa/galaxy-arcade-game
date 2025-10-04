import Phaser from 'phaser';
import { Player } from '../entities/Player';
import { Bullet } from '../entities/Bullet';
import { Enemy } from '../entities/Enemy';
import { EnemyManager } from '../managers/EnemyManager';

export class WaveScene extends Phaser.Scene {
  private stars!: Phaser.GameObjects.Group;
  private player!: Player;
  private enemyManager!: EnemyManager;
  private playerBullets!: Phaser.GameObjects.Group;
  private enemyBullets!: Phaser.GameObjects.Group;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd: any;
  private score: number = 0;
  private scoreText!: Phaser.GameObjects.Text;
  private livesText!: Phaser.GameObjects.Text;
  private waveCompleteText!: Phaser.GameObjects.Text;
  private waveCompleteTimer: number = 0;

  constructor() {
    super({ key: 'WaveScene' });
  }

  create(): void {
    // Create animated stars
    this.createStars();
    
    // Create player
    this.player = new Player(this, 400, 550);
    
    // Create bullet groups
    this.playerBullets = this.add.group({
      classType: Bullet,
      maxSize: 15,
      runChildUpdate: true
    });
    
    this.enemyBullets = this.add.group({
      classType: Bullet,
      maxSize: 30,
      runChildUpdate: true
    });
    
    // Create enemy manager
    this.enemyManager = new EnemyManager(this);
    
    // Setup input
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = this.input.keyboard!.addKeys('W,A,S,D,SPACE');
    
    // Create UI
    this.createUI();
    
    // Setup collisions
    this.setupCollisions();
  }

  update(time: number, delta: number): void {
    // Animate stars
    this.stars.children.entries.forEach((star) => {
      const starObj = star as Phaser.GameObjects.Rectangle;
      starObj.y += 0.5;
      
      if (starObj.y > 600) {
        starObj.y = -10;
        starObj.x = Phaser.Math.Between(0, 800);
      }
    });
    
    // Handle input
    this.handleInput();
    
    // Update player
    this.player.update(time, delta);
    
    // Update enemy manager
    this.enemyManager.update(time, delta);
    
    // Update enemy shooting
    this.updateEnemyShooting(time, delta);
    
    // Update UI
    this.updateUI();
    
    // Check wave completion
    this.checkWaveComplete();
    
    // Handle wave complete
    if (this.waveCompleteTimer > 0) {
      this.waveCompleteTimer -= delta;
      if (this.waveCompleteTimer <= 0) {
        this.onWaveComplete();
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
      
      // Create muzzle flash
      const flash = this.add.rectangle(this.player.x, this.player.y - 15, 10, 10, 0xffffff);
      this.tweens.add({
        targets: flash,
        alpha: 0,
        duration: 100,
        onComplete: () => flash.destroy()
      });
    }
  }

  private updateEnemyShooting(time: number, delta: number): void {
    this.enemyManager.getEnemies().children.entries.forEach((enemy) => {
      const enemyObj = enemy as Enemy;
      if (enemyObj.active && enemyObj.isAlive()) {
        enemyObj.update(time, delta);
        
        if (enemyObj.shoot()) {
          this.enemyShoot(enemyObj);
        }
      }
    });
  }

  private enemyShoot(enemy: Enemy): void {
    const bullet = this.enemyBullets.get() as Bullet;
    if (bullet) {
      bullet.fire(enemy.x, enemy.y + 20, 300);
    }
  }

  private setupCollisions(): void {
    // Player bullets vs enemies
    this.physics.add.overlap(
      this.playerBullets,
      this.enemyManager.getEnemies(),
      this.handlePlayerBulletHit,
      undefined,
      this
    );
    
    // Enemy bullets vs player
    this.physics.add.overlap(
      this.enemyBullets,
      this.player,
      this.handleEnemyBulletHit,
      undefined,
      this
    );
    
    // Enemies vs player
    this.physics.add.overlap(
      this.enemyManager.getEnemies(),
      this.player,
      this.handleEnemyPlayerCollision,
      undefined,
      this
    );
  }

  private handlePlayerBulletHit(bullet: any, enemy: any): void {
    const bulletObj = bullet as Bullet;
    const enemyObj = enemy as Enemy;
    
    // Reset bullet
    bulletObj.reset();
    
    // Damage enemy
    enemyObj.takeDamage(bulletObj.damage);
    
    // Create explosion effect
    this.createExplosion(enemyObj.x, enemyObj.y);
    
    // Add score
    if (!enemyObj.isAlive()) {
      this.score += enemyObj.scoreValue;
      enemyObj.die();
    }
  }

  private handleEnemyBulletHit(bullet: any, _player: any): void {
    const bulletObj = bullet as Bullet;
    
    // Reset bullet
    bulletObj.reset();
    
    // Damage player
    this.player.takeDamage();
    
    // Screen shake
    this.cameras.main.shake(200, 5);
    
    // Check game over
    if (!this.player.isAlive()) {
      this.gameOver();
    }
  }

  private handleEnemyPlayerCollision(enemy: any, _player: any): void {
    const enemyObj = enemy as Enemy;
    
    // Damage player
    this.player.takeDamage();
    
    // Destroy enemy
    enemyObj.die();
    
    // Screen shake
    this.cameras.main.shake(200, 5);
    
    // Check game over
    if (!this.player.isAlive()) {
      this.gameOver();
    }
  }

  private createExplosion(x: number, y: number): void {
    // Create particle explosion
    for (let i = 0; i < 8; i++) {
      const particle = this.add.rectangle(x, y, 3, 3, 0xff6600);
      this.tweens.add({
        targets: particle,
        x: x + Phaser.Math.Between(-30, 30),
        y: y + Phaser.Math.Between(-30, 30),
        alpha: 0,
        scaleX: 0,
        scaleY: 0,
        duration: 500,
        onComplete: () => particle.destroy()
      });
    }
  }

  private createUI(): void {
    // Score
    this.scoreText = this.add.text(20, 20, 'Score: 0', {
      fontSize: '24px',
      color: '#00ffff',
      fontFamily: 'Courier New'
    });
    
    // Lives
    this.livesText = this.add.text(720, 20, '❤️❤️❤️', {
      fontSize: '24px',
      fontFamily: 'Courier New'
    });
    
    // Wave complete text (hidden initially)
    this.waveCompleteText = this.add.text(400, 300, '', {
      fontSize: '48px',
      color: '#00ff00',
      fontFamily: 'Courier New'
    }).setOrigin(0.5).setVisible(false);
  }

  private updateUI(): void {
    this.scoreText.setText(`Score: ${this.score}`);
    
    const livesDisplay = '❤️'.repeat(this.player.hp) + '💔'.repeat(this.player.maxHp - this.player.hp);
    this.livesText.setText(livesDisplay);
  }

  private checkWaveComplete(): void {
    if (this.enemyManager.getAliveCount() === 0 && this.waveCompleteTimer === 0) {
      this.waveCompleteText.setText('WAVE COMPLETE!\n+1000 BONUS');
      this.waveCompleteText.setVisible(true);
      this.score += 1000;
      this.waveCompleteTimer = 3000; // 3 seconds
    }
  }

  private onWaveComplete(): void {
    // Transition to boss scene
    this.scene.start('BossScene', { score: this.score });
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
