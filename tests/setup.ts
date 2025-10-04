import { vi } from 'vitest';

// Mock Phaser without canvas dependencies
global.Phaser = {
  AUTO: 'AUTO',
  Physics: {
    Arcade: {
      Sprite: class MockSprite {
        x = 0;
        y = 0;
        hp = 1;
        maxHp = 1;
        damage = 1;
        scoreValue = 10;
        enemyType = 'grunt';
        shootCooldown = 0;
        speed = 300;
        velocityY = 0;
        explosionRadius = 50;
        active = true;
        visible = true;
        alpha = 1;

        constructor(scene: any, x: number, y: number, texture: string) {
          this.x = x;
          this.y = y;
        }

        setPosition(x: number, y: number) {
          this.x = x;
          this.y = y;
        }

        setVelocityX(velocity: number) {}
        setVelocityY(velocity: number) {}
        setActive(active: boolean) {
          this.active = active;
        }
        setVisible(visible: boolean) {
          this.visible = visible;
        }
        setAlpha(alpha: number) {
          this.alpha = alpha;
        }
        setDisplaySize(width: number, height: number) {}
        setCollideWorldBounds(collide: boolean) {}
        setTexture(texture: string) {}
        setTint(color: number) {}
        setOrigin(x: number, y?: number) {}
        setText(text: string) {}
        setColor(color: string) {}
        destroy() {}

        update(time: number, delta: number) {}
        shoot(): boolean { return true; }
        takeDamage(amount: number) {
          this.hp -= amount;
          if (this.hp < 0) this.hp = 0;
        }
        isAlive(): boolean {
          return this.hp > 0;
        }
        die() {
          this.active = false;
          this.visible = false;
        }
        fire(x: number, y: number, velocityY: number) {
          this.x = x;
          this.y = y;
          this.velocityY = velocityY;
        }
        reset() {
          this.active = false;
          this.visible = false;
        }
        explode() {}
      }
    }
  },
  Math: {
    Between: (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min,
    Distance: {
      Between: (x1: number, y1: number, x2: number, y2: number) => 
        Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
    }
  },
  Utils: {
    Array: {
      Shuffle: (array: any[]) => array.sort(() => Math.random() - 0.5),
      GetRandom: (array: any[]) => array[Math.floor(Math.random() * array.length)]
    }
  },
  Tweens: {
    add: vi.fn(() => ({
      on: vi.fn(),
      onComplete: vi.fn()
    }))
  },
  GameObjects: {
    Group: class MockGroup {
      children = {
        entries: [],
        add: vi.fn(),
        remove: vi.fn()
      };
      add = vi.fn();
      get = vi.fn(() => new global.Phaser.Physics.Arcade.Sprite(null, 0, 0, ''));
      countActive = vi.fn(() => 0);
    },
    Graphics: class MockGraphics {
      fillStyle = vi.fn();
      fillRect = vi.fn();
      lineStyle = vi.fn();
      strokeRect = vi.fn();
      beginPath = vi.fn();
      moveTo = vi.fn();
      lineTo = vi.fn();
      closePath = vi.fn();
      generateTexture = vi.fn();
      destroy = vi.fn();
    },
    Rectangle: class MockRectangle {
      x = 0;
      y = 0;
      alpha = 1;
      scaleX = 1;
      scaleY = 1;
      constructor(x: number, y: number, width: number, height: number, color: number) {
        this.x = x;
        this.y = y;
      }
      destroy = vi.fn();
    },
    Text: class MockText {
      x = 0;
      y = 0;
      text = '';
      color = '#ffffff';
      visible = true;
      constructor(x: number, y: number, text: string, style: any) {
        this.x = x;
        this.y = y;
        this.text = text;
      }
      setOrigin = vi.fn();
      setVisible = vi.fn();
      setText = vi.fn();
      setColor = vi.fn();
      destroy = vi.fn();
    },
    Sprite: class MockSprite {
      x = 0;
      y = 0;
      alpha = 1;
      constructor(x: number, y: number, texture: string) {
        this.x = x;
        this.y = y;
      }
      setDisplaySize = vi.fn();
      setTint = vi.fn();
      destroy = vi.fn();
    }
  },
  Scene: class MockScene {
    add = {
      existing: vi.fn(),
      group: vi.fn(() => new global.Phaser.GameObjects.Group()),
      graphics: vi.fn(() => new global.Phaser.GameObjects.Graphics()),
      rectangle: vi.fn((x, y, w, h, color) => new global.Phaser.GameObjects.Rectangle(x, y, w, h, color)),
      text: vi.fn((x, y, text, style) => new global.Phaser.GameObjects.Text(x, y, text, style)),
      sprite: vi.fn((x, y, texture) => new global.Phaser.GameObjects.Sprite(x, y, texture))
    };
    physics = {
      add: {
        existing: vi.fn(),
        overlap: vi.fn()
      }
    };
    input = {
      keyboard: {
        createCursorKeys: vi.fn(() => ({
          left: { isDown: false },
          right: { isDown: false },
          space: { isDown: false }
        })),
        addKeys: vi.fn(() => ({
          A: { isDown: false },
          D: { isDown: false },
          SPACE: { isDown: false },
          V: { isDown: false }
        })),
        on: vi.fn()
      }
    };
    cameras = {
      main: {
        setScroll: vi.fn(),
        shake: vi.fn()
      }
    };
    tweens = {
      add: vi.fn(() => ({
        on: vi.fn(),
        onComplete: vi.fn()
      }))
    };
    events = {
      emit: vi.fn()
    };
    time = {
      now: Date.now()
    };
    game = {
      loop: {
        delta: 16
      }
    };
  }
};

// Mock console methods to avoid noise in tests
global.console = {
  ...console,
  log: vi.fn(),
  warn: vi.fn(),
  error: vi.fn()
};
