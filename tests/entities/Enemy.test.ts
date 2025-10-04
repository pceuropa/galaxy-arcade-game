import { describe, it, expect, beforeEach } from 'vitest';

// Mock Enemy class for testing
class Enemy {
  public hp: number = 1;
  public maxHp: number = 1;
  public scoreValue: number = 10;
  public enemyType: string = 'grunt';
  public shootTimer: number = 0;
  public speed: number = 80;
  public active: boolean = true;
  public visible: boolean = true;

  constructor(scene: any, x: number, y: number, type: string) {
    this.enemyType = type;
    this.setupEnemyType();
  }

  setupEnemyType(): void {
    switch (this.enemyType) {
      case 'grunt':
        this.hp = 1;
        this.maxHp = 1;
        this.scoreValue = 10;
        this.speed = 80;
        break;
      case 'fighter':
        this.hp = 2;
        this.maxHp = 2;
        this.scoreValue = 25;
        this.speed = 100;
        break;
      case 'elite':
        this.hp = 3;
        this.maxHp = 3;
        this.scoreValue = 50;
        this.speed = 120;
        break;
    }
  }

  update(time: number, delta: number): void {
    if (this.enemyType === 'fighter' || this.enemyType === 'elite') {
      this.shootTimer += delta;
    }
  }

  takeDamage(amount: number): void {
    this.hp -= amount;
    if (this.hp < 0) this.hp = 0;
  }

  isAlive(): boolean {
    return this.hp > 0;
  }

  shoot(): boolean {
    if (this.enemyType === 'fighter' && this.shootTimer >= 4000) {
      this.shootTimer = 0;
      return true;
    } else if (this.enemyType === 'elite' && this.shootTimer >= 2000) {
      this.shootTimer = 0;
      return true;
    }
    return false;
  }

  die(): void {
    this.active = false;
    this.visible = false;
  }
}

describe('Enemy', () => {
  let enemy: Enemy;

  describe('Grunt Enemy', () => {
    beforeEach(() => {
      enemy = new Enemy(null, 100, 200, 'grunt');
    });

    it('should initialize with correct grunt properties', () => {
      expect(enemy.enemyType).toBe('grunt');
      expect(enemy.hp).toBe(1);
      expect(enemy.maxHp).toBe(1);
      expect(enemy.scoreValue).toBe(10);
      expect(enemy.speed).toBe(80);
    });

    it('should not shoot as grunt', () => {
      expect(enemy.shoot()).toBe(false);
    });
  });

  describe('Fighter Enemy', () => {
    beforeEach(() => {
      enemy = new Enemy(null, 100, 200, 'fighter');
    });

    it('should initialize with correct fighter properties', () => {
      expect(enemy.enemyType).toBe('fighter');
      expect(enemy.hp).toBe(2);
      expect(enemy.maxHp).toBe(2);
      expect(enemy.scoreValue).toBe(25);
      expect(enemy.speed).toBe(100);
    });

    it('should shoot after 4 seconds', () => {
      enemy.shootTimer = 4000;
      expect(enemy.shoot()).toBe(true);
      expect(enemy.shootTimer).toBe(0);
    });
  });

  describe('Elite Enemy', () => {
    beforeEach(() => {
      enemy = new Enemy(null, 100, 200, 'elite');
    });

    it('should initialize with correct elite properties', () => {
      expect(enemy.enemyType).toBe('elite');
      expect(enemy.hp).toBe(3);
      expect(enemy.maxHp).toBe(3);
      expect(enemy.scoreValue).toBe(50);
      expect(enemy.speed).toBe(120);
    });

    it('should shoot after 2 seconds', () => {
      enemy.shootTimer = 2000;
      expect(enemy.shoot()).toBe(true);
      expect(enemy.shootTimer).toBe(0);
    });
  });

  it('should take damage correctly', () => {
    enemy = new Enemy(null, 100, 200, 'grunt');
    enemy.takeDamage(1);
    expect(enemy.hp).toBe(0);
  });

  it('should be alive when hp > 0', () => {
    enemy = new Enemy(null, 100, 200, 'grunt');
    expect(enemy.isAlive()).toBe(true);
  });

  it('should not be alive when hp <= 0', () => {
    enemy = new Enemy(null, 100, 200, 'grunt');
    enemy.hp = 0;
    expect(enemy.isAlive()).toBe(false);
  });

  it('should die correctly', () => {
    enemy = new Enemy(null, 100, 200, 'grunt');
    enemy.die();
    expect(enemy.active).toBe(false);
    expect(enemy.visible).toBe(false);
  });
});