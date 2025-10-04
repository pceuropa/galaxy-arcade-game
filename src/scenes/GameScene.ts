import Phaser from 'phaser';
import { Player } from '../entities/Player';
import { Bullet } from '../entities/Bullet';
import { Enemy } from '../entities/Enemy';
import { Rocket } from '../entities/Rocket';

export class GameScene extends Phaser.Scene {
  private stars!: Phaser.GameObjects.Group;
  private player!: Player;
  private bullets!: Phaser.GameObjects.Group;
  private rockets!: Phaser.GameObjects.Group;
  private enemies!: Phaser.GameObjects.Group;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd: any;
  private score: number = 0;
  private energy: number = 100;
  private scoreText!: Phaser.GameObjects.Text;
  private energyText!: Phaser.GameObjects.Text;
  private progressText!: Phaser.GameObjects.Text;
  private difficultyText!: Phaser.GameObjects.Text;
  private enemySpawnTimer: number = 0;
  private enemySpawnDelay: number = 1000;
  private baseSpawnDelay: number = 1000;
  private enemyCount: number = 0;
  private maxEnemies: number = 1;
  private totalEnemiesKilled: number = 0;
  private bossThreshold: number = 20;
  private bossSpawned: boolean = false;
  private difficultyLevel: number = 1;
  private rocketCooldown: number = 0;

  constructor() {
    super({ key: 'GameScene' });
  }

  create(): void {
    // Create animated stars
    this.createStars();
    
    // Create player
    this.player = new Player(this, 400, 550);
    
    this.bullets = this.add.group({
      classType: Bullet,
      maxSize: 15,
      runChildUpdate: true
    });
    
    this.rockets = this.add.group({
      classType: Rocket,
      maxSize: 5,
      runChildUpdate: true
    });
    
    this.enemies = this.add.group({
      classType: Enemy,
      maxSize: 10,
      runChildUpdate: true
    });
    
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = this.input.keyboard!.addKeys('W,A,S,D,SPACE,V');
    
    // Create UI
    this.createUI();
    
    // Add instructions
    this.add.text(400, 580, 'Strzałki = Ruch | SPACE = Strzał | V = Rakieta', {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'Courier New'
    }).setOrigin(0.5);
    
    // Setup collisions
    this.setupCollisions();
    
    this.cameras.main.setScroll(0, -600);
    this.tweens.add({
      targets: this.cameras.main,
      scrollY: 0,
      duration: 1000,
      ease: 'Power2.easeOut',
      onComplete: () => {
        this.enemySpawnTimer = 0;
      }
    });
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
    
    this.player.update(time, delta);
    this.updateRocketCooldown(delta);
    this.updateEnemySpawning(delta);
    this.updateUI();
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
    
    if ((this.cursors.space.isDown || this.wasd.SPACE.isDown) && this.player.shoot()) {
      this.shoot();
    }
    
    if ((this.wasd.V.isDown) && this.rocketCooldown <= 0) {
      this.shootRocket();
    }
  }

  private shoot(): void {
    const bullet = this.bullets.get() as Bullet;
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

  private shootRocket(): void {
    const rocket = this.rockets.get() as Rocket;
    if (rocket) {
      rocket.fire(this.player.x, this.player.y - 30, -300);
      rocket.setOrigin(0.5, 0.5);
      rocket.setActive(true);
      rocket.setVisible(true);
      this.rocketCooldown = 2000;
      
      const flash = this.add.rectangle(this.player.x, this.player.y - 25, 15, 15, 0xff6600);
      this.tweens.add({
        targets: flash,
        alpha: 0,
        duration: 200,
        onComplete: () => flash.destroy()
      });
    }
  }

  private updateRocketCooldown(delta: number): void {
    if (this.rocketCooldown > 0) {
      this.rocketCooldown -= delta;
    }
  }

  private createUI(): void {
    this.scoreText = this.add.text(10, 10, 'Score: 0', {
      fontSize: '20px',
      color: '#00ffff',
      fontFamily: 'Courier New'
    });
    
    this.energyText = this.add.text(750, 10, 'Energy: 100%', {
      fontSize: '20px',
      color: '#00ff00',
      fontFamily: 'Courier New'
    });
    
    this.progressText = this.add.text(10, 35, 'Enemies: 0/20', {
      fontSize: '16px',
      color: '#ffff00',
      fontFamily: 'Courier New'
    });
    
    this.difficultyText = this.add.text(750, 35, 'Level: 1', {
      fontSize: '16px',
      color: '#ff6600',
      fontFamily: 'Courier New'
    });
  }

  private updateUI(): void {
    this.scoreText.setText(`Score: ${this.score}`);
    
    const energyColor = this.energy > 50 ? '#00ff00' : this.energy > 25 ? '#ffff00' : '#ff0000';
    this.energyText.setText(`Energy: ${Math.round(this.energy)}%`);
    this.energyText.setColor(energyColor);
    
    // Progress to boss
    this.progressText.setText(`Enemies: ${this.totalEnemiesKilled}/${this.bossThreshold}`);
    
    // Difficulty level
    this.difficultyText.setText(`Level: ${this.difficultyLevel}`);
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

  private updateEnemySpawning(delta: number): void {
    // Don't spawn enemies if boss is active
    if (this.bossSpawned) return;
    
    this.enemySpawnTimer += delta;
    
    if (this.enemySpawnTimer >= this.enemySpawnDelay && this.enemyCount < this.maxEnemies) {
      this.spawnEnemy();
      this.enemySpawnTimer = 0;
      
      // Update difficulty and spawn delay
      this.updateDifficulty();
    }
  }

  private updateDifficulty(): void {
    // Increase difficulty every 2.5 enemies killed (2x faster)
    const newLevel = Math.floor(this.totalEnemiesKilled / 2.5) + 1;
    if (newLevel > this.difficultyLevel) {
      this.difficultyLevel = newLevel;
      
      // Increase max enemies gradually (faster progression)
      this.maxEnemies = Math.min(3, Math.floor(this.difficultyLevel / 1.5) + 1);
      
      // Decrease spawn delay (much faster spawning)
      // Formula: baseDelay * (0.6 ^ level) with minimum of 500ms
      this.enemySpawnDelay = Math.max(500, this.baseSpawnDelay * Math.pow(0.6, this.difficultyLevel - 1));
      
      // Show difficulty increase notification
      this.showDifficultyNotification();
    }
  }

  private showDifficultyNotification(): void {
    const notification = this.add.text(400, 200, `Level ${this.difficultyLevel}!`, {
      fontSize: '32px',
      color: '#ff6600',
      fontFamily: 'Courier New'
    }).setOrigin(0.5);
    
    this.tweens.add({
      targets: notification,
      alpha: 0,
      y: 150,
      duration: 2000,
      onComplete: () => notification.destroy()
    });
  }

  private spawnEnemy(): void {
    const enemy = this.enemies.get() as Enemy;
    if (enemy) {
      enemy.setPosition(Phaser.Math.Between(100, 700), -100);
      enemy.enemyType = 'grunt';
      enemy.setupEnemyType();
      enemy.createEnemyGraphics();
      enemy.setActive(true);
      enemy.setVisible(true);
      
      this.tweens.add({
        targets: enemy,
        y: 80,
        duration: 2500,
        ease: 'Power2.easeOut',
        onComplete: () => {
          this.tweens.add({
            targets: enemy,
            x: Phaser.Math.Between(100, 700),
            duration: 4000,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
          });
        }
      });
      
      this.createEnemyTrail(enemy.x, enemy.y);
      this.enemyCount++;
    }
  }

  private createEnemyTrail(x: number, y: number): void {
    // Create trail particles for enemy entrance
    for (let i = 0; i < 5; i++) {
      const trail = this.add.rectangle(x, y, 2, 2, 0x00ff00);
      this.tweens.add({
        targets: trail,
        y: y + 50,
        alpha: 0,
        scaleX: 0,
        scaleY: 0,
        duration: 1000,
        delay: i * 100,
        onComplete: () => trail.destroy()
      });
    }
  }

  private setupCollisions(): void {
    this.physics.add.overlap(
      this.bullets,
      this.enemies,
      this.handlePlayerBulletHit,
      undefined,
      this
    );
    
    this.physics.add.overlap(
      this.rockets,
      this.enemies,
      this.handleRocketHit,
      undefined,
      this
    );
    
    this.physics.add.overlap(
      this.enemies,
      this.player,
      this.handleEnemyPlayerCollision,
      undefined,
      this
    );
  }

  private handlePlayerBulletHit(bullet: any, enemy: any): void {
    const bulletObj = bullet as Bullet;
    const enemyObj = enemy as Enemy;
    
    bulletObj.reset();
    enemyObj.takeDamage(bulletObj.damage);
    this.createExplosion(enemyObj.x, enemyObj.y);
    
    if (!enemyObj.isAlive()) {
      this.score += enemyObj.scoreValue;
      this.totalEnemiesKilled++;
      enemyObj.die();
      this.enemyCount--;
      this.checkBossSpawn();
    }
  }

  private handleRocketHit(rocket: any, enemy: any): void {
    const rocketObj = rocket as Rocket;
    const enemyObj = enemy as Enemy;
    
    rocketObj.explode();
    enemyObj.takeDamage(rocketObj.damage);
    this.createExplosion(enemyObj.x, enemyObj.y);
    
    if (!enemyObj.isAlive()) {
      this.score += enemyObj.scoreValue;
      this.totalEnemiesKilled++;
      enemyObj.die();
      this.enemyCount--;
      this.checkBossSpawn();
    }
  }

  private checkBossSpawn(): void {
    if (this.totalEnemiesKilled >= this.bossThreshold && !this.bossSpawned) {
      this.spawnBoss();
    }
  }

  private spawnBoss(): void {
    this.bossSpawned = true;
    
    // Show boss warning
    const warning = this.add.text(400, 300, 'BOSS INCOMING!', {
      fontSize: '48px',
      color: '#ff0000',
      fontFamily: 'Courier New'
    }).setOrigin(0.5);
    
    this.tweens.add({
      targets: warning,
      scaleX: 1.2,
      scaleY: 1.2,
      duration: 500,
      yoyo: true,
      repeat: 3,
      onComplete: () => {
        warning.destroy();
        // Transition to boss scene
        this.scene.start('BossScene', { 
          score: this.score,
          energy: this.energy,
          level: this.difficultyLevel
        });
      }
    });
  }

  private handleEnemyPlayerCollision(enemy: any, _player: any): void {
    const enemyObj = enemy as Enemy;
    
    // Damage player (3-5% energy)
    const damage = Phaser.Math.Between(3, 5);
    this.energy -= damage;
    if (this.energy < 0) this.energy = 0;
    
    // Destroy enemy
    enemyObj.die();
    this.enemyCount--;
    
    // Screen shake
    this.cameras.main.shake(200, 5);
    
    // Check game over
    if (this.energy <= 0) {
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

  private gameOver(): void {
    this.scene.start('MenuScene');
  }
}
