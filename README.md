# Galaxy Arcade Game v0.0.1

A space shooter game inspired by Galaga, built with Phaser 3 and TypeScript.

**Created by:** Pascal Marguzewicz  
**Version:** 0.0.1

## 🎮 Game Features

### Gameplay
- **Player Ship**: Blue triangular ship with 3 lives
- **Wave System**: 100 enemies in formation (70 Grunts, 25 Fighters, 5 Elites)
- **Boss Fight**: Epic 3-phase boss battle with different attack patterns
- **Scoring System**: Points for destroying enemies and boss
- **Visual Effects**: Particle explosions, screen shake, muzzle flash

### Controls
- **Movement**: Arrow Keys or A/D
- **Shooting**: Spacebar
- **Menu**: Spacebar to start

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint
```

### Development
The game runs on `http://localhost:3000` with hot-reload enabled.

## 🎯 Game Stages

### Stage 1: Menu
- Title screen with animated starfield
- Press SPACE to start

### Stage 2: Wave Battle
- 100 enemies spawn in formation
- 3 enemy types with different behaviors:
  - **Grunt** (Green): Basic enemies, 1 HP, 10 points
  - **Fighter** (Red): Shoots back, 2 HP, 25 points  
  - **Elite** (Purple): Dive attacks, 3 HP, 50 points
- Formation moves left-right and descends
- Random dive attacks from formation
- Wave complete bonus: +1000 points

### Stage 3: Boss Fight
- Large boss ship with 100 HP
- 3 phases with different attack patterns:
  - **Phase 1** (100-70 HP): Triple shot attacks
  - **Phase 2** (70-30 HP): Spread shots + minion spawns
  - **Phase 3** (30-0 HP): Bullet hell patterns
- Critical hit system with core points
- Boss defeat bonus: +10000 points

## 🛠️ Technical Details

### Architecture
- **Scenes**: MenuScene, WaveScene, BossScene
- **Entities**: Player, Enemy, Bullet, Boss
- **Managers**: EnemyManager for wave formation
- **Physics**: Arcade physics for collisions

### Performance
- Object pooling for bullets and enemies
- Efficient collision detection
- 60 FPS target with 100+ objects

### Code Quality
- TypeScript with strict mode
- ESLint configuration
- Clean separation of concerns
- Comprehensive type definitions

## 📁 Project Structure

```
src/
├── main.ts                 # Entry point
├── config/
│   └── GameConfig.ts      # Phaser configuration
├── scenes/
│   ├── MenuScene.ts       # Main menu
│   ├── WaveScene.ts       # Enemy wave battle
│   └── BossScene.ts       # Boss fight
├── entities/
│   ├── Player.ts          # Player ship
│   ├── Enemy.ts           # Enemy ships
│   ├── Bullet.ts          # Projectiles
│   └── Boss.ts            # Boss ship
└── managers/
    └── EnemyManager.ts    # Wave formation logic
```

## 🎨 Visual Design

- **Color Scheme**: Space theme with cyan, red, green, purple
- **Graphics**: Procedurally generated using Phaser Graphics API
- **Effects**: Particle explosions, screen shake, muzzle flash
- **UI**: Retro arcade style with monospace font

## 🏆 Scoring System

- Grunt Enemy: 10 points
- Fighter Enemy: 25 points  
- Elite Enemy: 50 points
- Wave Complete: +1000 points
- Boss Defeat: +10000 points

## 🎵 Audio (Future Enhancement)

Planned features for future versions:
- Background music
- Sound effects for shooting, explosions
- Boss phase transition sounds

## 🐛 Known Issues

- No audio implementation yet
- Could benefit from more visual polish
- No high score persistence

## 🤝 Contributing

This is a demo project, but suggestions are welcome!

## 📄 License

MIT License - feel free to use this code for learning or projects.
