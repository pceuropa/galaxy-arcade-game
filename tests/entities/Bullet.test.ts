import { describe, it, expect, beforeEach } from 'vitest';

// Mock Bullet class for testing
class Bullet {
  public damage: number = 1;
  public velocityY: number = 0;
  public x: number = 0;
  public y: number = 0;
  public active: boolean = false;
  public visible: boolean = false;

  constructor(scene: any, x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  fire(x: number, y: number, velocityY: number): void {
    this.x = x;
    this.y = y;
    this.velocityY = velocityY;
    this.active = true;
    this.visible = true;
  }

  update(): void {
    if (this.y < -10 || this.y > 610) {
      this.reset();
    }
  }

  reset(): void {
    this.active = false;
    this.visible = false;
    this.velocityY = 0;
  }
}

describe('Bullet', () => {
  let bullet: Bullet;

  beforeEach(() => {
    bullet = new Bullet(null, 100, 200);
  });

  it('should initialize with correct properties', () => {
    expect(bullet.damage).toBe(1);
    expect(bullet.velocityY).toBe(0);
    expect(bullet.active).toBe(false);
    expect(bullet.visible).toBe(false);
  });

  it('should fire correctly', () => {
    bullet.fire(150, 250, -500);
    expect(bullet.x).toBe(150);
    expect(bullet.y).toBe(250);
    expect(bullet.velocityY).toBe(-500);
    expect(bullet.active).toBe(true);
    expect(bullet.visible).toBe(true);
  });

  it('should reset correctly', () => {
    bullet.fire(150, 250, -500);
    bullet.reset();
    expect(bullet.active).toBe(false);
    expect(bullet.visible).toBe(false);
    expect(bullet.velocityY).toBe(0);
  });

  it('should reset when out of bounds above', () => {
    bullet.fire(150, -20, -500);
    bullet.update();
    expect(bullet.active).toBe(false);
  });

  it('should reset when out of bounds below', () => {
    bullet.fire(150, 650, 500);
    bullet.update();
    expect(bullet.active).toBe(false);
  });
});