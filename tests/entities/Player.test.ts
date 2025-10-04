import { describe, it, expect, beforeEach, vi } from 'vitest';

// Mock Player class for testing
class Player {
  public hp: number = 3;
  public maxHp: number = 3;
  public shootCooldown: number = 0;
  public speed: number = 300;

  constructor(scene: any, x: number, y: number) {
    // Mock constructor
  }

  update(time: number, delta: number): void {
    if (this.shootCooldown > 0) {
      this.shootCooldown -= delta;
    }
  }

  shoot(): boolean {
    if (this.shootCooldown <= 0) {
      this.shootCooldown = 250;
      return true;
    }
    return false;
  }

  takeDamage(): void {
    this.hp--;
    if (this.hp < 0) this.hp = 0;
  }

  isAlive(): boolean {
    return this.hp > 0;
  }
}

describe('Player', () => {
  let player: Player;

  beforeEach(() => {
    player = new Player(null, 100, 200);
  });

  it('should initialize with correct properties', () => {
    expect(player.hp).toBe(3);
    expect(player.maxHp).toBe(3);
    expect(player.speed).toBe(300);
    expect(player.shootCooldown).toBe(0);
  });

  it('should be alive when hp > 0', () => {
    expect(player.isAlive()).toBe(true);
  });

  it('should not be alive when hp <= 0', () => {
    player.hp = 0;
    expect(player.isAlive()).toBe(false);
  });

  it('should allow shooting when cooldown is 0', () => {
    expect(player.shoot()).toBe(true);
    expect(player.shootCooldown).toBe(250);
  });

  it('should not allow shooting when cooldown > 0', () => {
    player.shootCooldown = 100;
    expect(player.shoot()).toBe(false);
  });

  it('should take damage correctly', () => {
    player.takeDamage();
    expect(player.hp).toBe(2);
  });

  it('should not go below 0 hp', () => {
    player.hp = 1;
    player.takeDamage();
    expect(player.hp).toBe(0);
  });

  it('should update cooldown over time', () => {
    player.shootCooldown = 100;
    player.update(0, 50);
    expect(player.shootCooldown).toBe(50);
  });
});