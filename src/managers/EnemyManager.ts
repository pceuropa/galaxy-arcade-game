import Phaser from 'phaser';
import { Enemy, EnemyType } from '../entities/Enemy';

interface FormationPosition {
  x: number;
  y: number;
  occupied: boolean;
}

export class EnemyManager {
  private scene: Phaser.Scene;
  private enemies: Phaser.GameObjects.Group;
  private formation: FormationPosition[][];
  private groupDirection: number = 1; // 1 = right, -1 = left
  private groupSpeed: number = 50;
  private diveTimer: number = 0;
  private diveInterval: number = 3000; // 3-5 seconds

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.enemies = this.scene.add.group({
      classType: Enemy,
      maxSize: 100,
      runChildUpdate: true
    });
    
    this.formation = [];
    this.spawnFormation();
  }

  update(_time: number, delta: number): void {
    this.updateGroupMovement(delta);
    this.triggerDiveAttack(delta);
    this.checkFormationBounds();
  }

  private spawnFormation(): void {
    // Create 10x10 formation (100 enemies total)
    const startX = 200; // Center the formation
    const startY = 100;
    const spacing = 60;
    
    // Initialize formation array
    this.formation = [];
    
    // Spawn enemies in formation
    for (let row = 0; row < 10; row++) {
      this.formation[row] = [];
      for (let col = 0; col < 10; col++) {
        const x = startX + col * spacing;
        const y = startY + row * spacing;
        
        // Determine enemy type based on row
        let enemyType: EnemyType;
        if (row < 2) {
          enemyType = 'elite';
        } else if (row < 5) {
          enemyType = 'fighter';
        } else {
          enemyType = 'grunt';
        }
        
        // Create enemy
        const enemy = this.enemies.get() as Enemy;
        if (enemy) {
          enemy.setPosition(x, y - 100); // Start above screen
          enemy.enemyType = enemyType;
          enemy.setupEnemyType();
          enemy.createEnemyGraphics();
          enemy.setActive(true);
          enemy.setVisible(true);
          
          // Animate entrance
          this.scene.tweens.add({
            targets: enemy,
            y: y,
            duration: 2000,
            ease: 'Power2'
          });
        }
        
        this.formation[row][col] = { x, y, occupied: true };
      }
    }
  }

  private updateGroupMovement(delta: number): void {
    // Move all enemies together
    this.enemies.children.entries.forEach((enemy) => {
      const enemyObj = enemy as Enemy;
      if (enemyObj.active) {
        enemyObj.x += this.groupDirection * this.groupSpeed * (delta / 1000);
      }
    });
  }

  private triggerDiveAttack(delta: number): void {
    this.diveTimer += delta;
    
    if (this.diveTimer >= this.diveInterval) {
      this.diveTimer = 0;
      this.diveInterval = Phaser.Math.Between(3000, 5000);
      
      // Select random enemy for dive attack
      const activeEnemies = this.enemies.children.entries.filter(
        (enemy) => (enemy as Enemy).active
      ) as Enemy[];
      
      if (activeEnemies.length > 0) {
        const randomEnemy = Phaser.Utils.Array.GetRandom(activeEnemies);
        this.performDiveAttack(randomEnemy);
      }
    }
  }

  private performDiveAttack(enemy: Enemy): void {
    // Create dive attack animation
    const targetX = this.scene.physics.world.bounds.width / 2;
    const targetY = this.scene.physics.world.bounds.height - 100;
    
    this.scene.tweens.add({
      targets: enemy,
      x: targetX,
      y: targetY,
      duration: 2000,
      ease: 'Power2',
      onComplete: () => {
        // Return to formation or continue down
        if (enemy.active) {
          this.scene.tweens.add({
            targets: enemy,
            y: this.scene.physics.world.bounds.height + 50,
            duration: 1000,
            onComplete: () => {
              enemy.setActive(false);
              enemy.setVisible(false);
            }
          });
        }
      }
    });
  }

  private checkFormationBounds(): void {
    let shouldChangeDirection = false;
    
    this.enemies.children.entries.forEach((enemy) => {
      const enemyObj = enemy as Enemy;
      if (enemyObj.active) {
        if (enemyObj.x <= 50 || enemyObj.x >= 750) {
          shouldChangeDirection = true;
        }
      }
    });
    
    if (shouldChangeDirection) {
      this.groupDirection *= -1;
      
      // Move formation down
      this.enemies.children.entries.forEach((enemy) => {
        const enemyObj = enemy as Enemy;
        if (enemyObj.active) {
          enemyObj.y += 20;
        }
      });
    }
  }

  getAliveCount(): number {
    return this.enemies.children.entries.filter(
      (enemy) => (enemy as Enemy).active && (enemy as Enemy).isAlive()
    ).length;
  }

  getEnemies(): Phaser.GameObjects.Group {
    return this.enemies;
  }

  destroy(): void {
    this.enemies.destroy();
  }
}
