# Changelog

All notable changes to Galaxy Arcade Game will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.1] - 2024-12-19

### Added
- 🎮 **Complete Galaxy Arcade Game** - Full-featured space shooter inspired by Galaga
- 🚀 **Player Ship** - Modern triangular spaceship with smooth movement
- 🎯 **Shooting System** - Yellow energy bullets with muzzle flash effects
- 🚀 **Rocket System** - Orange rockets with cooldown (V key)
- 👾 **Enemy System** - 3 types: Grunt, Fighter, Elite with different behaviors
- 👑 **Boss Fight** - Multi-phase boss with blinking animation and attack patterns
- ⚡ **Energy System** - Replaced lives with energy bar (3-5% damage per hit)
- 📈 **Progressive Difficulty** - Enemies spawn faster and more frequently over time
- 🎨 **Modern Graphics** - Detailed ship designs for all entities
- 🎬 **Scene Transitions** - Smooth slide-down animations between scenes
- 🎵 **Visual Effects** - Explosions, trails, screen shake, and particle effects
- 🧪 **Comprehensive Testing** - 35 unit and integration tests with Vitest
- 📦 **Build System** - Vite + TypeScript + ESLint configuration
- 🎮 **Controls**:
  - Arrow Keys: Move
  - SPACE: Shoot bullets
  - V: Fire rockets (2s cooldown)

### Technical Details
- **Framework**: Phaser 3.80.1
- **Language**: TypeScript 5.2.2
- **Build Tool**: Vite 5.0.0
- **Testing**: Vitest 1.0.0
- **Linting**: ESLint 8.54.0
- **Resolution**: 800x600
- **FPS**: 60

### Game Mechanics
- **Player**: 3 HP → Energy system (100%)
- **Enemies**: Spawn after 5 seconds, progressive difficulty
- **Boss**: Appears after 20 enemies defeated
- **Scoring**: Points for destroying enemies and boss
- **Health**: Visual energy bar with color coding

### Author
**Pascal Marguzewicz** - Version 0.0.1

---

## Development History

### ETAP 0: SETUP PROJEKTU ✅
- [x] Vite + TypeScript + ESLint configuration
- [x] Phaser 3 setup with 800x600 canvas
- [x] Arcade physics and 60 FPS
- [x] Black background with parallax stars
- [x] Project structure and dependencies

### ETAP 1: STATEK KOSMICZNY (Player Scene) ✅
- [x] Player ship with movement controls
- [x] Shooting system with bullet pooling
- [x] UI elements (HP, Score, Instructions)
- [x] Visual polish (muzzle flash, bullet trails)
- [x] Screen bounds collision

### ETAP 2: 100 WROGÓW (Wave Scene - Galaxy Style) ✅
- [x] Enemy types (Grunt, Fighter, Elite)
- [x] Formation system and group movement
- [x] Individual enemy behavior and dive attacks
- [x] Enemy shooting patterns
- [x] Collision system and scoring

### ETAP 3: BOSS FIGHT (Final Boss Scene) ✅
- [x] Boss with multiple phases and health bar
- [x] Attack patterns (Triple Shot, Spread Shot, Laser Beam, Minion Spawn, Bullet Hell)
- [x] Boss weak points and critical hits
- [x] Boss defeat sequence and victory screen

### FINALIZACJA (Bonus) ✅
- [x] Main menu with author and version
- [x] Scene transitions and animations
- [x] Game over screen and pause system
- [x] Audio and visual polish
- [x] Comprehensive test suite
