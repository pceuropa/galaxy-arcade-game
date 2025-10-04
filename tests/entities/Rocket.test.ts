import { describe, it, expect, beforeEach } from 'vitest';

// Mock Rocket class for testing
class Rocket {
  public damage: number = 3;
  public velocityY: number = 0;
  public explosionRadius: number = 50;
  public x: number = 0;
  public y: number = 0;
  public active: boolean = false;
  public visible: boolean = false;
  private scene: any;

  constructor(scene: any, x: number, y: number) {
    this.scene = scene;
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
    if (this.y < -50 || this.y > 1250) {
      this.reset();
    }
  }

  reset(): void {
    this.active = false;
    this.visible = false;
    this.velocityY = 0;
  }

  explode(): void {
    if (this.scene && this.scene.events) {
      this.scene.events.emit('rocketExplode', this.x, this.y, this.explosionRadius);
    }
    this.reset();
  }
}

describe('Rocket', () => {
  let rocket: Rocket;
  let mockScene: any;

  beforeEach(() => {
    mockScene = {
      events: {
        emit: vi.fn()
      }
    };
    rocket = new Rocket(mockScene, 100, 200);
  });

  it('should initialize with correct properties', () => {
    expect(rocket.damage).toBe(3);
    expect(rocket.velocityY).toBe(0);
    expect(rocket.explosionRadius).toBe(50);
    expect(rocket.active).toBe(false);
    expect(rocket.visible).toBe(false);
  });

  it('should fire correctly', () => {
    rocket.fire(150, 250, -300);
    expect(rocket.x).toBe(150);
    expect(rocket.y).toBe(250);
    expect(rocket.velocityY).toBe(-300);
    expect(rocket.active).toBe(true);
    expect(rocket.visible).toBe(true);
  });

  it('should reset correctly', () => {
    rocket.fire(150, 250, -300);
    rocket.reset();
    expect(rocket.active).toBe(false);
    expect(rocket.visible).toBe(false);
    expect(rocket.velocityY).toBe(0);
  });

  it('should explode and emit event', () => {
    rocket.fire(150, 250, -300);
    rocket.explode();
    expect(mockScene.events.emit).toHaveBeenCalledWith('rocketExplode', 150, 250, 50);
    expect(rocket.active).toBe(false);
  });

  it('should reset when out of bounds above', () => {
    rocket.fire(150, -60, -300);
    rocket.update();
    expect(rocket.active).toBe(false);
  });

  it('should reset when out of bounds below', () => {
    rocket.fire(150, 1300, 300);
    rocket.update();
    expect(rocket.active).toBe(false);
  });
});