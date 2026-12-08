# **Battle Simulator — Final Full-Stack Architecture**



Architecture finalized

Advanced engineering



We're locking this in as a **full-stack, real-time multiplayer Battle Simulator**, built with React, TypeScript, Node.js, Express, Socket.io, MongoDB and Redis.

This will be more than a game project. It will be an advanced engineering project covering game development, object-oriented programming, algorithms, backend architecture, distributed systems, real-time networking, database design, security and deployment.

[「王國紀元」英雄指南 - Game Center](https://images.openai.com/static-rsc-4/kE0-Nl0MdcCDVDda6xT9qh0wNML9D0wF4sQC2p6vKSJi4MwaiZzOVVbOFADe9qFEZl8wfXt7X_UyprDC3ibPjivXhdHdOxE2x1PO__MsOw9lPNlvAw_2gPvBcvuKApiaRFdUKu0FZqMqznr0G74WirDztf4nRow8SKAbKI23rnk?purpose=inline)

[game.edu.kg](https://game.edu.kg/research/twbs/view-L3R3L2Jsb2cvZ2FtZS1ndWlkZXMvbG9yZHMtbW9iaWxlL2xta3ctaGVyby1ndWlkZS10dy5odG1s?utm_source=chatgpt.com)

# **Battle Simulator**

*Real-time Multiplayer Strategy Sandbox*

**Final technology decisions**

| Area               | Technology                |
| ------------------ | ------------------------- |
| Frontend           | React + TypeScript + Vite |
| UI styling         | Tailwind CSS              |
| State management   | Redux Toolkit             |
| Game rendering     | HTML5 Canvas 2D           |
| Game engine        | Custom TypeScript engine  |
| Backend            | Node.js + Express.js      |
| Real-time          | Socket.io                 |
| Primary database   | MongoDB + Mongoose        |
| Cache / room state | Redis                     |
| Validation         | Zod                       |
| Authentication     | JWT + Refresh Tokens      |
| Testing            | Vitest + Jest + Supertest |
| Containerization   | Docker                    |
| CI/CD              | GitHub Actions            |
| Deployment         | AWS                       |

## **1. Final product scope**

The application will have four major experiences.

[Crusader's March on Steam](https://images.openai.com/static-rsc-4/EBosD1FTWsAqNSZw5VB-YLzjN1m6usi3AE0XLhoNY95htCxtA6qE7hSGmE2Ne1pz9GvVd0icJtlmm1AUADaj_-USyRE4DchIpBCASH-ASR3-a1wXG3fSQDApGxVkBTXxDooDIx5eHTrAVL8g6QdCYE9gpRtrptNToWE2wvrGEfo?purpose=inline)

**1. Sandbox Mode**

Place units, create armies, customize terrain and run battles.

[BattleForge - Erster Trailer und neue Screenshots](https://images.openai.com/static-rsc-4/FQ641fEeuvwyUjaN7lskLCx9o9gUJLl5JoK-oSwikP9LhiUAsSvSLBHgQeKMMqWIgjn5I228WtP_c1ZyR_-kyyY9I4kxVEMHRY6ji_F_IicYgiNQ1tpBYZ9msPY95vSawpi9PZAe4CxCjRqLQFbVR18OI25Rqcoo8XBETuJSlTU?purpose=inline)

**2. Battle Mode**

AI-controlled units, automatic targeting, movement, attacks and victory conditions.

[HEROish on Steam](https://images.openai.com/static-rsc-4/yrc-gogaESfhFslPAwBEezTgGi4cYst6rBuRMyA9x8_2xBGZwagS3JTj7hNwXQBbHk5Co2bqNtDOjrqIJ26e6xy3401XY3K-ZH4nEj2H76oAtS-B7VmJN_OM7AeZzBbRucUQfx_DBQ3waEa_9PQO3g9XLr5yK9RpKq7f_ynbcVo?purpose=inline)

**3. Multiplayer Mode**

Create rooms, invite friends, synchronize battles and compete.

[AoE4 World (@aoe4world) on X](https://images.openai.com/static-rsc-4/ZOy0KcJ8drsn-akD9nzNL5PUE55slbrpaF5nKWrXJpwu8Md29NsFYpYYD9WtZfu8PoNBkFVdgFrP1upuYYHcHPLzOpnnn7Hf3X1HxekZKvBiN4jN0RxN4LiXoiaOKayxh3gaI7yySIU4644UDqSMLNlKOkk6nZ5qFZSRAM5cz1Y?purpose=inline)

**4. Player Dashboard**

Battle history, replays, saved maps, statistics and leaderboards.

### **Functional requirements**

| Feature         | Requirements                               |
| --------------- | ------------------------------------------ |
| Unit placement  | Drag and draw to spawn units               |
| Unit categories | Army, animals, mythical, terrain           |
| Team management | Red team, blue team, neutral               |
| Combat          | Melee, ranged, area damage                 |
| Movement        | Target-based movement and pathfinding      |
| AI              | Target selection and behavior              |
| Physics         | Collision detection and resolution         |
| Map editor      | Custom terrain and battlefield size        |
| Game controls   | Start, pause, resume, reset, speed         |
| Multiplayer     | Room-based real-time battles               |
| Authentication  | Registration, login, logout                |
| Sharing         | Share battle configurations                |
| Replay          | Record and replay battles                  |
| Leaderboard     | Player rankings                            |
| Administration  | Manage users, maps and unit configurations |

**Scope boundary:** V1 will be a 2D top-down sandbox game, not a 3D game. We will build the game mechanics ourselves rather than depend on an existing game engine.

# **2. Overall system architecture**

The project will use a monorepo architecture.

```

battle-simulator/
│
├── apps/
│   ├── frontend/              # React application
│   ├── backend/               # Node.js application
│   └── admin/                 # Admin dashboard (later)
│
├── packages/
│   ├── game-engine/           # Shared simulation engine
│   ├── game-contracts/        # Shared interfaces and DTOs
│   ├── game-config/           # Unit and game configurations
│   └── validation/            # Shared Zod schemas
│
├── infrastructure/
│   ├── docker/
│   ├── nginx/
│   ├── aws/
│   └── monitoring/
│
├── docs/
│   ├── architecture/
│   ├── database/
│   ├── api/
│   ├── socket-events/
│   └── development/
│
├── scripts/
├── docker-compose.yml
├── package.json
├── pnpm-workspace.yaml
└── README.md

```

## **Architecture diagram**

\#chatgpt-mermaid-\_r_rd\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_rd\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_rd\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_rd\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_rd\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rd\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_rd\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_rd\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_rd\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_rd\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_rd\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_rd\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_rd\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_rd\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_rd\_ p{margin:0;}#chatgpt-mermaid-\_r_rd\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rd\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rd\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rd\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_rd\_ .label text,#chatgpt-mermaid-\_r_rd\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rd\_ .node rect,#chatgpt-mermaid-\_r_rd\_ .node circle,#chatgpt-mermaid-\_r_rd\_ .node ellipse,#chatgpt-mermaid-\_r_rd\_ .node polygon,#chatgpt-mermaid-\_r_rd\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_rd\_ .rough-node .label text,#chatgpt-mermaid-\_r_rd\_ .node .label text,#chatgpt-mermaid-\_r_rd\_ .image-shape .label,#chatgpt-mermaid-\_r_rd\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_rd\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_rd\_ .rough-node .label,#chatgpt-mermaid-\_r_rd\_ .node .label,#chatgpt-mermaid-\_r_rd\_ .image-shape .label,#chatgpt-mermaid-\_r_rd\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_rd\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_rd\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_rd\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_rd\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_rd\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_rd\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_rd\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_rd\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_rd\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_rd\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_rd\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rd\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rd\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_rd\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rd\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_rd\_ .icon-shape,#chatgpt-mermaid-\_r_rd\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_rd\_ .icon-shape p,#chatgpt-mermaid-\_r_rd\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_rd\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_rd\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_rd\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_rd\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_rd\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_rd\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_rd\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_rd\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_rd\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_rd\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_rd\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_rd\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_rd\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_rd\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_rd\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_rd\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_rd\_ .node rect,#chatgpt-mermaid-\_r_rd\_ .node circle,#chatgpt-mermaid-\_r_rd\_ .node ellipse,#chatgpt-mermaid-\_r_rd\_ .node polygon,#chatgpt-mermaid-\_r_rd\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_rd\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_rd\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_rd\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_rd\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_rd\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}InfrastructureNode.js BackendShared PackagesReact FrontendMongoDBRedisExpress REST APIAuthenticationRoom ManagerSocket.io GatewayAuthoritative Battle EngineMatchmakingGame RulesGame ContractsUnit ConfigurationsReact UIInput ManagerRedux ToolkitLocal Game EngineCanvas RendererSocket ClientPlayers

### **Important architectural rule**

The shared game engine contains the rules, but the server owns multiplayer authority.

- Solo mode: browser executes the simulation.
- Multiplayer mode: server executes the authoritative simulation.
- Browser: sends player commands and renders received state.
- Shared package: provides identical combat, movement and validation rules.

The client must never be trusted to decide the final damage, winner, health or battle outcome.

# **3. Complete frontend architecture**

The frontend will have 15 modules, organized by responsibility.

```

apps/frontend/src/
│
├── app/
│   ├── App.tsx
│   ├── Router.tsx
│   ├── store.ts
│   ├── rootReducer.ts
│   └── hooks.ts
│
├── core/
│   ├── GameEngine.ts
│   ├── GameLoop.ts
│   ├── CanvasRenderer.ts
│   ├── Camera.ts
│   ├── SceneManager.ts
│   ├── RenderLayers.ts
│   ├── ViewportManager.ts
│   └── EngineLifecycle.ts
│
├── entities/
│   ├── Unit.ts
│   ├── UnitFactory.ts
│   ├── UnitRegistry.ts
│   ├── UnitTypes.ts
│   ├── EntityManager.ts
│   ├── Terrain.ts
│   ├── Building.ts
│   └── Projectile.ts
│
├── combat/
│   ├── CombatSystem.ts
│   ├── TargetingSystem.ts
│   ├── MovementSystem.ts
│   ├── DamageCalculator.ts
│   ├── HealthSystem.ts
│   ├── AttackSystem.ts
│   ├── ProjectileSystem.ts
│   └── WinConditionChecker.ts
│
├── ai/
│   ├── AIController.ts
│   ├── BehaviorTree.ts
│   ├── StateMachine.ts
│   ├── DecisionEngine.ts
│   ├── Pathfinding.ts
│   ├── ThreatAssessment.ts
│   └── DifficultyManager.ts
│
├── physics/
│   ├── PhysicsWorld.ts
│   ├── CollisionDetector.ts
│   ├── CollisionResolver.ts
│   ├── SpatialGrid.ts
│   └── MovementResolver.ts
│
├── input/
│   ├── InputManager.ts
│   ├── MouseHandler.ts
│   ├── TouchHandler.ts
│   ├── KeyboardHandler.ts
│   ├── DrawHandler.ts
│   ├── EraserTool.ts
│   ├── SelectionTool.ts
│   └── ThrottledSpawner.ts
│
├── maps/
│   ├── MapManager.ts
│   ├── MapGenerator.ts
│   ├── TerrainGenerator.ts
│   ├── MapValidator.ts
│   └── MapPresets.ts
│
├── animation/
│   ├── AnimationManager.ts
│   ├── SpriteAnimator.ts
│   ├── ParticleSystem.ts
│   └── EffectRenderer.ts
│
├── audio/
│   ├── AudioManager.ts
│   ├── SoundEffects.ts
│   └── MusicManager.ts
│
├── multiplayer/
│   ├── socketClient.ts
│   ├── SyncManager.ts
│   ├── StateInterpolator.ts
│   ├── ReconnectionManager.ts
│   ├── PredictionManager.ts
│   └── NetworkEvents.ts
│
├── services/
│   ├── apiClient.ts
│   ├── authService.ts
│   ├── battleService.ts
│   ├── mapService.ts
│   ├── replayService.ts
│   └── leaderboardService.ts
│
├── state/
│   ├── slices/
│   │   ├── authSlice.ts
│   │   ├── gameSlice.ts
│   │   ├── unitsSlice.ts
│   │   ├── teamSlice.ts
│   │   ├── mapSlice.ts
│   │   ├── settingsSlice.ts
│   │   ├── multiplayerSlice.ts
│   │   └── dashboardSlice.ts
│   │
│   └── selectors/
│       ├── gameSelectors.ts
│       ├── unitSelectors.ts
│       └── playerSelectors.ts
│
├── persistence/
│   ├── SaveManager.ts
│   ├── LocalStorageManager.ts
│   ├── IndexedDBManager.ts
│   └── ReplayRecorder.ts
│
├── analytics/
│   ├── BattleAnalytics.ts
│   ├── PerformanceMonitor.ts
│   └── FPSCounter.ts
│
├── components/
│   ├── canvas/
│   ├── units/
│   ├── controls/
│   ├── multiplayer/
│   ├── dashboard/
│   └── common/
│
├── pages/
│   ├── HomePage.tsx
│   ├── GamePage.tsx
│   ├── LobbyPage.tsx
│   ├── ProfilePage.tsx
│   ├── BattleHistoryPage.tsx
│   └── LeaderboardPage.tsx
│
├── hooks/
├── utils/
├── types/
├── constants/
├── assets/
└── main.tsx

```

## **Frontend module specifications**

| Module      | Detailed functionality                         |
| ----------- | ---------------------------------------------- |
| Core        | Canvas lifecycle, rendering, camera, game loop |
| Entities    | Unit creation, attributes, entity lifecycle    |
| Combat      | Attacks, damage, health and targeting          |
| AI          | Behavior trees, decisions and difficulty       |
| Physics     | Collision detection, spatial partitioning      |
| Input       | Mouse, keyboard, touch and drawing             |
| Maps        | Map creation, terrain and validation           |
| Animation   | Sprite sheets, particles and effects           |
| Audio       | Background music and sound effects             |
| Multiplayer | Socket communication and state reconciliation  |
| Services    | REST API communication                         |
| State       | UI state and application configuration         |
| Persistence | Local saving and replay recording              |
| Analytics   | FPS, simulation performance and statistics     |
| Components  | Reusable React interface                       |

### **Important: Redux versus Game Engine**

Don't put every unit's position and health into Redux and dispatch an action 60 times per second.

Use the following separation:

| Data                                   | Owner       |
| -------------------------------------- | ----------- |
| Selected unit type                     | Redux       |
| Selected category                      | Redux       |
| Game settings                          | Redux       |
| Current game mode                      | Redux       |
| UI pause state                         | Redux       |
| Active simulation entities             | Game Engine |
| Unit positions                         | Game Engine |
| Unit health during battle              | Game Engine |
| Collision information                  | Game Engine |
| Server-authoritative multiplayer state | Backend     |

This avoids unnecessary React rendering and Redux overhead.

# **4. Shared game-engine architecture**

Core architectural decision

This is the most important part of the entire project.

Create a separate TypeScript package named `@battle-simulator/game-engine`.

It must not depend on React, Express, Socket.io, MongoDB or browser APIs.

That allows both the browser and backend to execute the same game rules.

## **Shared package structure**

```

packages/game-engine/src/
│
├── engine/
│   ├── SimulationEngine.ts
│   ├── SimulationLoop.ts
│   ├── SimulationClock.ts
│   ├── TickProcessor.ts
│   └── SimulationConfig.ts
│
├── entities/
│   ├── UnitDefinition.ts
│   ├── UnitState.ts
│   ├── Entity.ts
│   └── EntityFactory.ts
│
├── systems/
│   ├── TargetingSystem.ts
│   ├── MovementSystem.ts
│   ├── CombatSystem.ts
│   ├── HealthSystem.ts
│   ├── CollisionSystem.ts
│   ├── ProjectileSystem.ts
│   └── WinConditionSystem.ts
│
├── algorithms/
│   ├── AStar.ts
│   ├── SpatialHash.ts
│   ├── NearestNeighbor.ts
│   └── RandomGenerator.ts
│
├── rules/
│   ├── CombatRules.ts
│   ├── MovementRules.ts
│   ├── TeamRules.ts
│   └── BattleRules.ts
│
├── commands/
│   ├── PlaceUnitCommand.ts
│   ├── RemoveUnitCommand.ts
│   ├── StartBattleCommand.ts
│   └── CommandValidator.ts
│
├── events/
│   ├── GameEvent.ts
│   └── EventEmitter.ts
│
├── serialization/
│   ├── StateSerializer.ts
│   └── StateHasher.ts
│
└── index.ts

```

## **Simulation execution flow**

\#chatgpt-mermaid-\_r_rs\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_rs\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_rs\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_rs\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_rs\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rs\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_rs\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_rs\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_rs\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_rs\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_rs\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_rs\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_rs\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_rs\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_rs\_ p{margin:0;}#chatgpt-mermaid-\_r_rs\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rs\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rs\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rs\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_rs\_ .label text,#chatgpt-mermaid-\_r_rs\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rs\_ .node rect,#chatgpt-mermaid-\_r_rs\_ .node circle,#chatgpt-mermaid-\_r_rs\_ .node ellipse,#chatgpt-mermaid-\_r_rs\_ .node polygon,#chatgpt-mermaid-\_r_rs\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_rs\_ .rough-node .label text,#chatgpt-mermaid-\_r_rs\_ .node .label text,#chatgpt-mermaid-\_r_rs\_ .image-shape .label,#chatgpt-mermaid-\_r_rs\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_rs\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_rs\_ .rough-node .label,#chatgpt-mermaid-\_r_rs\_ .node .label,#chatgpt-mermaid-\_r_rs\_ .image-shape .label,#chatgpt-mermaid-\_r_rs\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_rs\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_rs\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_rs\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_rs\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_rs\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_rs\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_rs\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_rs\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_rs\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_rs\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_rs\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rs\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rs\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_rs\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_rs\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_rs\_ .icon-shape,#chatgpt-mermaid-\_r_rs\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_rs\_ .icon-shape p,#chatgpt-mermaid-\_r_rs\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_rs\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_rs\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_rs\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_rs\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_rs\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_rs\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_rs\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_rs\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_rs\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_rs\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_rs\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_rs\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_rs\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_rs\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_rs\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_rs\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_rs\_ .node rect,#chatgpt-mermaid-\_r_rs\_ .node circle,#chatgpt-mermaid-\_r_rs\_ .node ellipse,#chatgpt-mermaid-\_r_rs\_ .node polygon,#chatgpt-mermaid-\_r_rs\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_rs\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_rs\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_rs\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_rs\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_rs\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Receive Game CommandValidate CommandUpdate Game StateUpdate AI DecisionsFind TargetsCalculate MovementResolve CollisionsExecute CombatApply DamageCheck Win ConditionGenerate State SnapshotRender / Broadcast

### **Simulation rules**

We will use:

- Fixed simulation timestep: 20 ticks per second initially.
- Rendering: independently scheduled using `requestAnimationFrame`.
- Server: owns multiplayer simulation.
- Snapshot synchronization: periodically sends authoritative state.
- Interpolation: smooths remote unit movement.
- Prediction: optional client-side prediction for responsive controls.
- Reconciliation: corrects client state against server state.
- State hashing: detects simulation divergence.

Why 20 ticks initially? It is a reasonable starting point for a sandbox with many units. We will benchmark before deciding whether to increase it.

**Advanced concepts you'll learn:**

1. Fixed timestep versus variable timestep.
2. Game loops and scheduling.
3. Deterministic simulation.
4. Event-driven architecture.
5. State synchronization.
6. Client prediction.
7. Server reconciliation.
8. Spatial partitioning.
9. Object pooling.
10. Performance profiling.

One important nuance: fixed ticks alone do not guarantee deterministic simulations. We must also control random number generation, update ordering, floating-point differences and command processing.

# **5. Complete backend architecture**

The backend will use a modular monolith architecture.

We will not start with microservices. A properly structured modular monolith is easier to develop, debug, test and deploy. We can extract services later if traffic justifies it.

## **Backend folder structure**

```

apps/backend/src/
│
├── server/
│   ├── app.ts
│   ├── server.ts
│   ├── socket.ts
│   ├── database.ts
│   ├── redis.ts
│   └── gracefulShutdown.ts
│
├── config/
│   ├── env.ts
│   ├── database.config.ts
│   ├── redis.config.ts
│   ├── socket.config.ts
│   └── game.config.ts
│
├── modules/
│   │
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.repository.ts
│   │   ├── auth.routes.ts
│   │   ├── auth.validation.ts
│   │   └── token.service.ts
│   │
│   ├── users/
│   │   ├── user.controller.ts
│   │   ├── user.service.ts
│   │   ├── user.repository.ts
│   │   ├── user.model.ts
│   │   └── user.routes.ts
│   │
│   ├── rooms/
│   │   ├── room.manager.ts
│   │   ├── room.controller.ts
│   │   ├── room.service.ts
│   │   ├── room.repository.ts
│   │   ├── room.model.ts
│   │   └── room.validation.ts
│   │
│   ├── battle/
│   │   ├── BattleEngine.ts
│   │   ├── BattleManager.ts
│   │   ├── BattleSimulator.ts
│   │   ├── BattleStateManager.ts
│   │   ├── BattleValidator.ts
│   │   ├── BattleResultCalculator.ts
│   │   ├── BattleSnapshotService.ts
│   │   └── BattleHistoryService.ts
│   │
│   ├── units/
│   │   ├── unit.controller.ts
│   │   ├── unit.service.ts
│   │   ├── unit.repository.ts
│   │   ├── unit.model.ts
│   │   └── unit.validation.ts
│   │
│   ├── maps/
│   │   ├── map.controller.ts
│   │   ├── map.service.ts
│   │   ├── map.repository.ts
│   │   ├── map.model.ts
│   │   └── map.validation.ts
│   │
│   ├── multiplayer/
│   │   ├── socket.gateway.ts
│   │   ├── socket.service.ts
│   │   ├── SyncManager.ts
│   │   ├── PlayerConnectionManager.ts
│   │   ├── StateBroadcaster.ts
│   │   ├── SocketAuthenticator.ts
│   │   └── event.validation.ts
│   │
│   ├── matchmaking/
│   │   ├── matchmaking.controller.ts
│   │   ├── matchmaking.service.ts
│   │   ├── matchmaking.queue.ts
│   │   └── matchmaking.repository.ts
│   │
│   ├── replay/
│   │   ├── replay.controller.ts
│   │   ├── replay.service.ts
│   │   ├── replay.repository.ts
│   │   ├── replay.model.ts
│   │   └── replay.processor.ts
│   │
│   ├── leaderboard/
│   │   ├── leaderboard.controller.ts
│   │   ├── leaderboard.service.ts
│   │   ├── leaderboard.repository.ts
│   │   └── leaderboard.model.ts
│   │
│   ├── notifications/
│   │   ├── notification.controller.ts
│   │   ├── notification.service.ts
│   │   └── notification.model.ts
│   │
│   └── admin/
│       ├── admin.controller.ts
│       ├── admin.service.ts
│       └── admin.routes.ts
│
├── middleware/
│   ├── authenticate.ts
│   ├── authorize.ts
│   ├── validateRequest.ts
│   ├── rateLimiter.ts
│   ├── errorHandler.ts
│   ├── requestLogger.ts
│   └── socketAuth.ts
│
├── infrastructure/
│   ├── cache/
│   │   ├── RedisCache.ts
│   │   └── CacheManager.ts
│   ├── messaging/
│   │   └── EventPublisher.ts
│   └── logging/
│       └── Logger.ts
│
├── jobs/
│   ├── cleanupRooms.job.ts
│   ├── replayProcessing.job.ts
│   ├── leaderboardUpdate.job.ts
│   └── expiredSessions.job.ts
│
├── shared/
│   ├── errors/
│   ├── constants/
│   ├── interfaces/
│   ├── enums/
│   └── utils/
│
├── routes/
│   └── index.ts
│
└── tests/
    ├── unit/
    ├── integration/
    ├── socket/
    └── e2e/

```

## **Backend module responsibilities**

| Module         | Business responsibility                         |
| -------------- | ----------------------------------------------- |
| Authentication | Account creation, login, refresh and logout     |
| Users          | Profiles, preferences and player information    |
| Rooms          | Create, join, leave and close rooms             |
| Battle         | Simulation execution and results                |
| Units          | Unit configurations and stat validation         |
| Maps           | Map creation, editing and sharing               |
| Multiplayer    | Socket events and synchronization               |
| Matchmaking    | Opponent discovery and pairing                  |
| Replay         | Record and reconstruct battles                  |
| Leaderboard    | Player ranking and statistics                   |
| Notifications  | Invitations and game alerts                     |
| Admin          | Platform management                             |
| Middleware     | Security and validation                         |
| Infrastructure | Redis, logging and messaging                    |
| Jobs           | Scheduled maintenance and background processing |

### **Backend request architecture**

Every REST module should follow this pattern:

```

HTTP Request
    |
    v
Route
    |
    v
Authentication Middleware
    |
    v
Validation Middleware
    |
    v
Controller
    |
    v
Service
    |
    v
Repository
    |
    v
MongoDB / Redis
    |
    v
Response

```

Responsibilities:

- **Controller:** Handles HTTP request and response.
- **Service:** Contains business rules.
- **Repository:** Handles database operations.
- **Model:** Defines database structure.
- **Validation:** Checks incoming data.
- **Middleware:** Handles cross-cutting concerns.

Avoid putting business logic inside controllers.

# **6. MongoDB database blueprint**

We will use MongoDB as the persistent database and Redis as the fast operational store.

## **6.1 Database collections**

## **battle_simulator database**

MongoDB

**users**

User accounts

**refreshTokens**

Session management

**battleRooms**

Room records

**battles**

Completed battles

**battleSetups**

Saved configurations

**units**

Unit definitions

**maps**

Custom maps

**replays**

Replay metadata

**leaderboards**

Player rankings

**notifications**

User alerts

## **6.2 Schema designs**

These are the initial logical schemas. We'll use Mongoose schemas with TypeScript interfaces and Zod request validation.

### **A. Users collection**

```
User {
  _id: ObjectId;
  username: string;
  email: string;
  passwordHash: string;

  avatar?: string;

  role: "player" | "admin";
  status: "active" | "suspended";

  stats: {
    gamesPlayed: number;
    wins: number;
    losses: number;
    rating: number;
  };

  preferences: {
    soundEnabled: boolean;
    musicEnabled: boolean;
    preferredTeam: string;
  };

  createdAt: Date;
  updatedAt: Date;
}
```

Indexes:

- Unique `email`.
- Unique `username`.
- `stats.rating` for ranking queries.

### **B. BattleRooms collection**

```
BattleRoom {
  _id: ObjectId;
  roomCode: string;
  hostId: ObjectId;

  players: [{
    userId: ObjectId;
    team: "red" | "blue";
    status: "waiting" | "ready" | "disconnected";
    joinedAt: Date;
  }];

  settings: {
    maxPlayers: number;
    isPrivate: boolean;
    mapId?: ObjectId;
    timeLimit?: number;
  };

  status:
    | "waiting"
    | "ready"
    | "running"
    | "completed"
    | "closed";

  battleId?: ObjectId;

  createdAt: Date;
  expiresAt: Date;
}
```

Indexes:

- Unique `roomCode`.
- `hostId`.
- `status`.
- TTL index on `expiresAt` for eligible expired room documents.

Redis, rather than this collection, will hold rapidly changing active room state.

### **C. Battles collection**

```
Battle {
  _id: ObjectId;

  roomId: ObjectId;
  mapId?: ObjectId;

  players: [{
    userId: ObjectId;
    team: "red" | "blue";
  }];

  configuration: {
    tickRate: number;
    gameSpeed: number;
    randomSeed: number;
  };

  result: {
    winner?: "red" | "blue" | "draw";
    duration: number;
    totalUnitsSpawned: number;
    totalDamage: number;
  };

  status: "running" | "completed" | "aborted";

  startedAt: Date;
  completedAt?: Date;
}
```

### **D. BattleSetups collection**

This collection stores reusable battlefield configurations.

```
BattleSetup {
  _id: ObjectId;

  ownerId: ObjectId;
  title: string;
  description?: string;

  map: {
    width: number;
    height: number;
    terrain: object[];
  };

  units: [{
    unitType: string;
    team: "red" | "blue" | "neutral";
    x: number;
    y: number;
    rotation: number;
  }];

  visibility: "private" | "unlisted" | "public";

  version: number;
  createdAt: Date;
  updatedAt: Date;
}
```

Use bounded map and unit counts, schema validation and a maximum document size strategy. If configurations become large, store assets separately and keep references in MongoDB.

### **E. Units collection**

```
Unit {
  _id: ObjectId;

  type: string;
  name: string;
  category: string;

  stats: {
    health: number;
    damage: number;
    attackRange: number;
    attackSpeed: number;
    movementSpeed: number;
    armor: number;
  };

  abilities: [{
    name: string;
    cooldown: number;
    damage?: number;
    range?: number;
  }];

  asset: {
    spriteUrl: string;
    animationUrl?: string;
  };

  enabled: boolean;
  version: number;

  createdAt: Date;
  updatedAt: Date;
}
```

### **F. Maps collection**

```
Map {
  _id: ObjectId;

  ownerId: ObjectId;
  name: string;

  dimensions: {
    width: number;
    height: number;
  };

  terrain: [{
    type: string;
    x: number;
    y: number;
    width: number;
    height: number;
    blocksMovement: boolean;
  }];

  visibility: "private" | "public";
  version: number;

  createdAt: Date;
  updatedAt: Date;
}
```

### **G. Replays collection**

```
Replay {
  _id: ObjectId;
  battleId: ObjectId;
  ownerId: ObjectId;

  metadata: {
    duration: number;
    tickRate: number;
    engineVersion: string;
    randomSeed: number;
  };

  eventStorage: {
    type: "embedded" | "external";
    location?: string;
    eventCount: number;
  };

  snapshots: [{
    tick: number;
    storageKey: string;
  }];

  createdAt: Date;
}
```

Store replay event streams in chunked storage rather than embedding an unlimited number of events in a MongoDB document. Snapshots allow seeking without replaying the entire match.

### **H. Leaderboards collection**

```
Leaderboard {
  _id: ObjectId;
  userId: ObjectId;

  rating: number;
  wins: number;
  losses: number;
  totalGames: number;

  season: string;
  updatedAt: Date;
}
```

### **I. Notifications collection**

```
Notification {
  _id: ObjectId;
  userId: ObjectId;

  type: string;
  title: string;
  message: string;

  data?: object;
  isRead: boolean;

  createdAt: Date;
}
```

## **6.3 MongoDB indexing strategy**

| Collection    | Index                           |
| ------------- | ------------------------------- |
| users         | Unique email, unique username   |
| battleRooms   | Unique roomCode, status         |
| battles       | roomId, completedAt, player IDs |
| battleSetups  | ownerId + updatedAt             |
| units         | type unique, category           |
| maps          | ownerId + visibility            |
| replays       | battleId unique, ownerId        |
| leaderboards  | season + rating descending      |
| notifications | userId + createdAt descending   |

**Important database engineering topics:** compound indexes, query execution plans, aggregation pipelines, pagination, schema validation, transactions and database migrations.

MongoDB transactions should be reserved for operations that genuinely need atomic multi-document updates. Don't use them for every normal CRUD operation.

# **7. Redis architecture**

Redis will manage temporary, high-frequency data.

| Redis key                    | Purpose                   |
| ---------------------------- | ------------------------- |
| `room:{roomId}:state`        | Active room state         |
| `room:{roomId}:players`      | Active player connections |
| `battle:{battleId}:snapshot` | Latest battle snapshot    |
| `battle:{battleId}:tick`     | Current simulation tick   |
| `matchmaking:queue`          | Waiting players           |
| `user:{userId}:session`      | Active session metadata   |
| `leaderboard:{season}`       | Cached ranking data       |

### **Redis responsibilities**

1. Active multiplayer room management.
2. Player connection status.
3. Matchmaking queues.
4. Latest authoritative snapshots.
5. Rate limiting.
6. Short-lived caches.
7. Distributed coordination between server instances.

For the first implementation, one backend instance can maintain its own active simulation objects in memory, with Redis supporting shared coordination and recovery metadata.

When scaling horizontally, use Socket.io's Redis adapter and an explicit room ownership/worker routing strategy. The Redis adapter distributes socket events; it does not automatically distribute or coordinate game simulation execution.

# **8. REST API contracts**

All endpoints will use:

`/api/v1`

## **Authentication APIs**

| Method | Endpoint         | Request                   | Response     |
| ------ | ---------------- | ------------------------- | ------------ |
| POST   | `/auth/register` | username, email, password | User         |
| POST   | `/auth/login`    | email, password           | Access token |
| POST   | `/auth/refresh`  | Refresh credential        | New tokens   |
| POST   | `/auth/logout`   | Refresh credential        | Success      |
| GET    | `/auth/me`       | Authenticated request     | User         |

## **User APIs**

| Method | Endpoint          | Purpose             |
| ------ | ----------------- | ------------------- |
| GET    | `/users/me`       | Get own profile     |
| PATCH  | `/users/me`       | Update profile      |
| GET    | `/users/:id`      | View public profile |
| GET    | `/users/me/stats` | Player statistics   |

## **Unit APIs**

| Method | Endpoint                  | Purpose             |
| ------ | ------------------------- | ------------------- |
| GET    | `/units`                  | List units          |
| GET    | `/units/:type`            | Get unit details    |
| GET    | `/units/categories`       | List categories     |
| POST   | `/admin/units`            | Create unit         |
| PATCH  | `/admin/units/:id`        | Update unit         |
| PATCH  | `/admin/units/:id/status` | Enable/disable unit |

## **Map APIs**

| Method | Endpoint              | Purpose             |
| ------ | --------------------- | ------------------- |
| GET    | `/maps`               | List available maps |
| POST   | `/maps`               | Create map          |
| GET    | `/maps/:id`           | Get map             |
| PATCH  | `/maps/:id`           | Update map          |
| DELETE | `/maps/:id`           | Delete map          |
| POST   | `/maps/:id/duplicate` | Duplicate map       |

## **Battle APIs**

| Method | Endpoint              | Purpose         |
| ------ | --------------------- | --------------- |
| POST   | `/battles/setups`     | Save setup      |
| GET    | `/battles/setups`     | List own setups |
| GET    | `/battles/setups/:id` | Load setup      |
| PATCH  | `/battles/setups/:id` | Update setup    |
| DELETE | `/battles/setups/:id` | Delete setup    |
| GET    | `/battles/history`    | Battle history  |
| GET    | `/battles/:id`        | Battle details  |
| GET    | `/battles/:id/result` | Battle result   |

## **Multiplayer APIs**

| Method | Endpoint             | Purpose              |
| ------ | -------------------- | -------------------- |
| POST   | `/rooms`             | Create room          |
| GET    | `/rooms/:code`       | Get room information |
| POST   | `/rooms/:code/join`  | Join room            |
| POST   | `/matchmaking/queue` | Enter matchmaking    |
| DELETE | `/matchmaking/queue` | Leave matchmaking    |

## **Replay and leaderboard APIs**

| Method | Endpoint                  | Purpose                |
| ------ | ------------------------- | ---------------------- |
| GET    | `/replays`                | List replays           |
| GET    | `/replays/:id`            | Replay metadata        |
| GET    | `/replays/:id/events`     | Retrieve replay chunks |
| GET    | `/leaderboard`            | Global rankings        |
| GET    | `/leaderboard/:season`    | Seasonal rankings      |
| GET    | `/notifications`          | List notifications     |
| PATCH  | `/notifications/:id/read` | Mark notification read |

### **Example API contract**

**POST&#x20;**`/api/v1/rooms`

Request:

```
{
  "settings": {
    "maxPlayers": 2,
    "isPrivate": false,
    "mapId": "MAP_OBJECT_ID"
  }
}
```

Response:

```
{
  "success": true,
  "data": {
    "roomCode": "AB12CD",
    "status": "waiting",
    "maxPlayers": 2
  }
}
```

### **Standard response format**

```
{
  "success": true,
  "data": {},
  "meta": {
    "requestId": "request-id"
  }
}
```

Error format:

```
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid battle configuration",
    "details": []
  }
}
```

Use consistent HTTP status codes, pagination and request IDs. Never expose internal stack traces to clients.

# **9. Socket.io event architecture**

This is the heart of multiplayer.

We will organize socket events into namespaces or event groups logically. For V1, a single `/game` namespace is sufficient.

## **Client → Server events**

| Event            | Payload        | Responsibility    |
| ---------------- | -------------- | ----------------- |
| `room:create`    | Room settings  | Create room       |
| `room:join`      | Room code      | Join room         |
| `room:leave`     | Room ID        | Leave room        |
| `room:ready`     | Ready status   | Mark player ready |
| `battle:start`   | Room ID        | Request start     |
| `unit:place`     | Unit placement | Place unit        |
| `unit:remove`    | Unit ID        | Remove unit       |
| `battle:pause`   | Battle ID      | Request pause     |
| `battle:resume`  | Battle ID      | Request resume    |
| `battle:forfeit` | Battle ID      | Surrender         |
| `chat:send`      | Message        | Send chat         |

## **Server → Client events**

| Event                 | Responsibility              |
| --------------------- | --------------------------- |
| `room:created`        | Room created                |
| `room:updated`        | Room state changed          |
| `room:player-joined`  | Player joined               |
| `room:player-left`    | Player left                 |
| `room:player-ready`   | Player ready status         |
| `battle:started`      | Battle initialized          |
| `battle:snapshot`     | Authoritative game snapshot |
| `battle:unit-placed`  | Placement accepted          |
| `battle:unit-removed` | Removal accepted            |
| `battle:paused`       | Battle paused               |
| `battle:resumed`      | Battle resumed              |
| `battle:ended`        | Final result                |
| `battle:error`        | Action rejected             |
| `player:disconnected` | Player disconnected         |
| `player:reconnected`  | Player reconnected          |
| `chat:received`       | Chat message                |

## **Socket communication flow**

Player BBattle EngineRoom ManagerSocket GatewayReact ClientPlayer APlayer BBattle EngineRoom ManagerSocket GatewayReact ClientPlayer A#chatgpt-mermaid-\_r_un\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_un\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_un\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_un\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_un\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_un\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_un\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_un\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_un\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_un\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_un\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_un\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_un\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_un\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_un\_ p{margin:0;}#chatgpt-mermaid-\_r_un\_ .actor{stroke:rgb(31, 78, 148);fill:rgb(9, 23, 44);stroke-width:1;}#chatgpt-mermaid-\_r_un\_ rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_un\_ rect.note[data-look="neo"]{stroke:rgb(58, 132, 63);fill:rgb(48, 48, 48);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_un\_ text.actor>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_un\_ .actor-line{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_un\_ .innerArc{stroke-width:1.5;stroke-dasharray:none;}#chatgpt-mermaid-\_r_un\_ .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:rgb(154, 154, 154);}#chatgpt-mermaid-\_r_un\_ .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:rgb(154, 154, 154);}#chatgpt-mermaid-\_r_un\_ [id$="-arrowhead"] path{fill:rgb(154, 154, 154);stroke:rgb(154, 154, 154);}#chatgpt-mermaid-\_r_un\_ .sequenceNumber{fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_un\_ [id$="-sequencenumber"]{fill:rgb(154, 154, 154);}#chatgpt-mermaid-\_r_un\_ [id$="-crosshead"] path{fill:rgb(154, 154, 154);stroke:rgb(154, 154, 154);}#chatgpt-mermaid-\_r_un\_ .messageText{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_un\_ .labelBox{stroke:rgba(255, 255, 255, 0.15);fill:rgb(0, 0, 0);filter:none;}#chatgpt-mermaid-\_r_un\_ .labelText,#chatgpt-mermaid-\_r_un\_ .labelText>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_un\_ .loopText,#chatgpt-mermaid-\_r_un\_ .loopText>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_un\_ .sectionTitle,#chatgpt-mermaid-\_r_un\_ .sectionTitle>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_un\_ .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:rgba(255, 255, 255, 0.15);fill:rgba(255, 255, 255, 0.15);}#chatgpt-mermaid-\_r_un\_ .note{stroke:rgb(58, 132, 63);fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_un\_ .noteText,#chatgpt-mermaid-\_r_un\_ .noteText>tspan{fill:rgb(237, 237, 237);stroke:none;font-weight:normal;}#chatgpt-mermaid-\_r_un\_ .activation0{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-\_r_un\_ .activation1{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-\_r_un\_ .activation2{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-\_r_un\_ .actorPopupMenu{position:absolute;}#chatgpt-mermaid-\_r_un\_ .actorPopupMenuPanel{position:absolute;fill:rgb(9, 23, 44);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#chatgpt-mermaid-\_r_un\_ .actor-man circle,#chatgpt-mermaid-\_r_un\_ line{fill:rgb(9, 23, 44);stroke-width:2px;}#chatgpt-mermaid-\_r_un\_ g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_un\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_un\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_un\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_un\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_un\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_un\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_un\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_un\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_un\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_un\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_un\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_un\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_un\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_un\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_un\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_un\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_un\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_un\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}loop[Simulation ticks]Place soldierunit:placeAuthenticate + validateVerify room and teamApply placement commandUpdate authoritative stateEmit accepted eventbattle:unit-placedbattle:unit-placedUpdate simulationState snapshotbattle:snapshotbattle:snapshot

### **Example unit placement payload**

```
interface UnitPlacePayload {
  commandId: string;
  roomId: string;
  unitType: string;

  position: {
    x: number;
    y: number;
  };

  team: "red" | "blue";
}
```

### **Example battle snapshot**

```
interface BattleSnapshot {
  battleId: string;
  tick: number;
  serverTime: number;

  units: Array<{
    id: string;
    type: string;
    team: string;

    x: number;
    y: number;

    health: number;
    state: string;
  }>;

  result?: {
    winner: string;
  };
}
```

### **Multiplayer reliability requirements**

We need to implement:

- Unique command IDs for deduplication.
- Server-side ownership and team validation.
- Sequence numbers for ordered commands.
- Acknowledgements for accepted/rejected commands.
- Reconnection and state resynchronization.
- Snapshot versioning.
- Bounded event payload sizes.
- Rate limits on placement and chat.
- Room capacity checks.
- Disconnect grace periods.

A critical detail: do not send the entire battlefield 60 times per second. Begin with periodic snapshots, then optimize with delta updates and interpolation after profiling.

# **10. Authentication and security architecture**

We will implement proper application security rather than just adding JWT and calling it done.

## **Authentication flow**

MongoDBExpress APIReactUserMongoDBExpress APIReactUser#chatgpt-mermaid-\_r_v8\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_v8\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_v8\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_v8\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_v8\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_v8\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_v8\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_v8\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_v8\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_v8\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_v8\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_v8\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_v8\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_v8\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_v8\_ p{margin:0;}#chatgpt-mermaid-\_r_v8\_ .actor{stroke:rgb(31, 78, 148);fill:rgb(9, 23, 44);stroke-width:1;}#chatgpt-mermaid-\_r_v8\_ rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_v8\_ rect.note[data-look="neo"]{stroke:rgb(58, 132, 63);fill:rgb(48, 48, 48);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_v8\_ text.actor>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_v8\_ .actor-line{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_v8\_ .innerArc{stroke-width:1.5;stroke-dasharray:none;}#chatgpt-mermaid-\_r_v8\_ .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:rgb(154, 154, 154);}#chatgpt-mermaid-\_r_v8\_ .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:rgb(154, 154, 154);}#chatgpt-mermaid-\_r_v8\_ [id$="-arrowhead"] path{fill:rgb(154, 154, 154);stroke:rgb(154, 154, 154);}#chatgpt-mermaid-\_r_v8\_ .sequenceNumber{fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_v8\_ [id$="-sequencenumber"]{fill:rgb(154, 154, 154);}#chatgpt-mermaid-\_r_v8\_ [id$="-crosshead"] path{fill:rgb(154, 154, 154);stroke:rgb(154, 154, 154);}#chatgpt-mermaid-\_r_v8\_ .messageText{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_v8\_ .labelBox{stroke:rgba(255, 255, 255, 0.15);fill:rgb(0, 0, 0);filter:none;}#chatgpt-mermaid-\_r_v8\_ .labelText,#chatgpt-mermaid-\_r_v8\_ .labelText>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_v8\_ .loopText,#chatgpt-mermaid-\_r_v8\_ .loopText>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_v8\_ .sectionTitle,#chatgpt-mermaid-\_r_v8\_ .sectionTitle>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-\_r_v8\_ .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:rgba(255, 255, 255, 0.15);fill:rgba(255, 255, 255, 0.15);}#chatgpt-mermaid-\_r_v8\_ .note{stroke:rgb(58, 132, 63);fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_v8\_ .noteText,#chatgpt-mermaid-\_r_v8\_ .noteText>tspan{fill:rgb(237, 237, 237);stroke:none;font-weight:normal;}#chatgpt-mermaid-\_r_v8\_ .activation0{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-\_r_v8\_ .activation1{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-\_r_v8\_ .activation2{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-\_r_v8\_ .actorPopupMenu{position:absolute;}#chatgpt-mermaid-\_r_v8\_ .actorPopupMenuPanel{position:absolute;fill:rgb(9, 23, 44);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#chatgpt-mermaid-\_r_v8\_ .actor-man circle,#chatgpt-mermaid-\_r_v8\_ line{fill:rgb(9, 23, 44);stroke-width:2px;}#chatgpt-mermaid-\_r_v8\_ g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_v8\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_v8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_v8\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_v8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_v8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_v8\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_v8\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_v8\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Login credentialsPOST /auth/loginFind userUser recordVerify passwordGenerate access tokenStore refresh token hashAccess token + refresh cookieAuthenticated requestVerify access tokenProtected resource

## **Security implementation checklist**

| Area                  | Implementation                              |
| --------------------- | ------------------------------------------- |
| Passwords             | Argon2id or bcrypt                          |
| Authentication        | Short-lived JWT access tokens               |
| Refresh tokens        | Rotation and revocation                     |
| Authorization         | Role-based access control                   |
| API validation        | Zod                                         |
| HTTP security         | Helmet                                      |
| CORS                  | Explicit allowed origins                    |
| Rate limiting         | Redis-backed limits                         |
| Socket authentication | JWT handshake validation                    |
| Socket authorization  | Room and team membership                    |
| Database security     | Least-privilege credentials                 |
| Secrets               | Environment variables / AWS Secrets Manager |
| Anti-cheat            | Server-authoritative simulation             |
| Input security        | Payload limits and sanitization             |

**Important security rules:**

1. Never trust client-submitted damage or health values.
2. Never allow a player to modify another player's units.
3. Validate every socket command.
4. Restrict map and unit placement to configured boundaries.
5. Prevent replay attacks using command IDs and sequence validation.
6. Use secure, HTTP-only, SameSite refresh-token cookies.
7. Protect state-changing cookie-authenticated requests against CSRF.
8. Keep admin functionality separate from player permissions.

# **11. Game algorithms and engineering requirements**

This is where the project becomes genuinely advanced.

| Algorithm / Concept  | Where we use it       | Why                                  |
| -------------------- | --------------------- | ------------------------------------ |
| A\*                  | Pathfinding           | Find routes around obstacles         |
| BFS                  | Grid navigation       | Explore reachable cells              |
| Spatial hashing      | Collision detection   | Reduce unnecessary comparisons       |
| Nearest-neighbor     | Targeting             | Find nearby enemies                  |
| Finite State Machine | Unit AI               | Control unit behavior                |
| Behavior Trees       | Advanced AI           | Create complex decisions             |
| Object Pooling       | Projectiles/particles | Reduce allocation overhead           |
| Fixed Timestep       | Simulation            | Stable game updates                  |
| Interpolation        | Multiplayer rendering | Smooth remote movement               |
| State Hashing        | Simulation checks     | Detect state divergence              |
| Snapshotting         | Replays               | Restore battle at a particular point |
| Event Sourcing       | Replay recording      | Reconstruct battles from commands    |

### **Example unit state machine**

\#chatgpt-mermaid-\_r_vf\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_vf\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vf\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_vf\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_vf\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_vf\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_vf\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_vf\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_vf\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_vf\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_vf\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_vf\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_vf\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_vf\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_vf\_ p{margin:0;}#chatgpt-mermaid-\_r_vf\_ defs [id$="-barbEnd"]{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_vf\_ g.stateGroup text{fill:rgb(31, 78, 148);stroke:none;font-size:10px;}#chatgpt-mermaid-\_r_vf\_ g.stateGroup text{fill:rgb(237, 237, 237);stroke:none;font-size:10px;}#chatgpt-mermaid-\_r_vf\_ g.stateGroup .state-title{font-weight:bolder;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_vf\_ g.stateGroup rect{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_vf\_ g.stateGroup line{stroke:rgb(175, 175, 175);stroke-width:1;}#chatgpt-mermaid-\_r_vf\_ .transition{stroke:rgb(175, 175, 175);stroke-width:1;fill:none;}#chatgpt-mermaid-\_r_vf\_ .stateGroup .composit{fill:transparent;border-bottom:1px;}#chatgpt-mermaid-\_r_vf\_ .stateGroup .alt-composit{fill:#e0e0e0;border-bottom:1px;}#chatgpt-mermaid-\_r_vf\_ .state-note{stroke:rgb(58, 132, 63);fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_vf\_ .state-note text{fill:rgb(237, 237, 237);stroke:none;font-size:10px;}#chatgpt-mermaid-\_r_vf\_ .stateLabel .box{stroke:none;stroke-width:0;fill:rgb(9, 23, 44);opacity:0.5;}#chatgpt-mermaid-\_r_vf\_ .edgeLabel .label rect{fill:rgb(9, 23, 44);opacity:0.5;}#chatgpt-mermaid-\_r_vf\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_vf\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_vf\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_vf\_ .edgeLabel .label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_vf\_ .label div .edgeLabel{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_vf\_ .stateLabel text{fill:rgb(237, 237, 237);font-size:10px;font-weight:bold;}#chatgpt-mermaid-\_r_vf\_ .node circle.state-start{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_vf\_ .node .fork-join{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_vf\_ .node circle.state-end{fill:rgb(31, 78, 148);stroke:transparent;stroke-width:1.5;}#chatgpt-mermaid-\_r_vf\_ .end-state-inner{fill:transparent;stroke-width:1.5;}#chatgpt-mermaid-\_r_vf\_ .node rect{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_vf\_ .node polygon{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_vf\_ [id$="-barbEnd"]{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_vf\_ .statediagram-cluster rect{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_vf\_ .cluster-label,#chatgpt-mermaid-\_r_vf\_ .nodeLabel{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_vf\_ .statediagram-cluster rect.outer{rx:5px;ry:5px;}#chatgpt-mermaid-\_r_vf\_ .statediagram-state .divider{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_vf\_ .statediagram-state .title-state{rx:5px;ry:5px;}#chatgpt-mermaid-\_r_vf\_ .statediagram-cluster.statediagram-cluster .inner{fill:transparent;}#chatgpt-mermaid-\_r_vf\_ .statediagram-cluster.statediagram-cluster-alt .inner{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_vf\_ .statediagram-cluster .inner{rx:0;ry:0;}#chatgpt-mermaid-\_r_vf\_ .statediagram-state rect.basic{rx:5px;ry:5px;}#chatgpt-mermaid-\_r_vf\_ .statediagram-state rect.divider{stroke-dasharray:10,10;fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_vf\_ .note-edge{stroke-dasharray:5;}#chatgpt-mermaid-\_r_vf\_ .statediagram-note rect{fill:rgb(48, 48, 48);stroke:rgb(58, 132, 63);stroke-width:1px;rx:0;ry:0;}#chatgpt-mermaid-\_r_vf\_ .statediagram-note rect{fill:rgb(48, 48, 48);stroke:rgb(58, 132, 63);stroke-width:1px;rx:0;ry:0;}#chatgpt-mermaid-\_r_vf\_ .statediagram-note text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_vf\_ .statediagram-note .nodeLabel{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_vf\_ .statediagram .edgeLabel{color:red;}#chatgpt-mermaid-\_r_vf\_ [id$="-dependencyStart"],#chatgpt-mermaid-\_r_vf\_ [id$="-dependencyEnd"]{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);stroke-width:1;}#chatgpt-mermaid-\_r_vf\_ .statediagramTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].statediagram-cluster rect{fill:rgb(9, 23, 44);stroke:url(#chatgpt-mermaid-\_r_vf\_-gradient);stroke-width:1;}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].statediagram-cluster rect.outer{rx:5px;ry:5px;filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vf\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_vf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_vf\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_vf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_vf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vf\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_vf\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_vf\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}IdleMovingAttackingDeadEnemy detectedTarget in rangeTarget out of rangeTarget eliminatedTarget lostHealth zeroHealth zeroHealth zero

### **Example unit behavior**

A soldier:

1. Searches for enemies.
2. Selects the nearest valid target.
3. Checks whether the target is within attack range.
4. Moves toward the target if out of range.
5. Attacks when within range.
6. Applies damage according to combat rules.
7. Recalculates the next action.
8. Dies when health reaches zero.

An archer will have different targeting and attack-range behavior. A dragon might have area damage and flying movement.

This is a good opportunity to learn the Strategy and State design patterns.

# **12. Testing architecture**

Testing should be designed into the project from Phase 1.

```

tests/
│
├── frontend/
│   ├── components/
│   ├── hooks/
│   ├── state/
│   └── integration/
│
├── game-engine/
│   ├── entities/
│   ├── combat/
│   ├── movement/
│   ├── physics/
│   └── simulation/
│
├── backend/
│   ├── auth/
│   ├── users/
│   ├── rooms/
│   ├── battles/
│   └── repositories/
│
├── multiplayer/
│   ├── socket-auth.test.ts
│   ├── room-sync.test.ts
│   ├── reconnection.test.ts
│   └── battle-sync.test.ts
│
├── e2e/
│   ├── registration.spec.ts
│   ├── create-room.spec.ts
│   ├── join-room.spec.ts
│   └── multiplayer-battle.spec.ts
│
└── performance/
    ├── simulation.bench.ts
    ├── socket-load.test.ts
    └── api-load.test.ts

```

## **Testing tools**

| Testing area          | Tool                  |
| --------------------- | --------------------- |
| Frontend unit tests   | Vitest                |
| React component tests | React Testing Library |
| Game engine           | Vitest                |
| Backend unit tests    | Jest or Vitest        |
| REST API integration  | Supertest             |
| Socket integration    | Socket.io Client      |
| Browser E2E           | Playwright            |
| Load testing          | k6                    |
| Code quality          | ESLint + TypeScript   |
| Coverage              | V8 coverage           |

### **Important test scenarios**

- A soldier attacks an enemy when in range.
- An archer attacks from a distance.
- A unit cannot move through an obstacle.
- Two units cannot occupy an invalid overlapping position.
- Dead units cannot attack.
- A player cannot control the opposing team.
- A disconnected player can reconnect.
- A room cannot exceed its player capacity.
- Duplicate placement commands are not executed twice.
- Both players receive consistent battle outcomes.

# **13. Development backlog — complete implementation tasks**

We will manage the project using Epics → Features → Tasks → Subtasks.

Here is the initial implementation backlog.

## **Project backlog**

**12 development epics**

Planned

Expand each epic to see its implementation tasks.

E01 — Project Foundation6 tasks

01

Initialize pnpm monorepo

02

Configure TypeScript and path aliases

03

Create frontend and backend applications

04

Configure shared packages

05

Configure ESLint, Prettier and Git hooks

06

Create Docker development environment

E02 — Canvas Engine6 tasks

E03 — Entity Management6 tasks

E04 — Input and Unit Placement6 tasks

E05 — Combat and Physics6 tasks

E06 — AI and Maps6 tasks

E07 — Game Experience6 tasks

E08 — Authentication and APIs6 tasks

E09 — Multiplayer Rooms6 tasks

E10 — Authoritative Multiplayer6 tasks

E11 — Persistence and Competition6 tasks

E12 — Production Engineering6 tasks

These are the initial feature tasks, not the final Jira ticket count. Each task will be decomposed into implementation, testing and acceptance criteria before development.

# **14. Guided development roadmap**

I recommend a 24-week development roadmap at approximately 12–15 focused hours per week. It is a planning estimate, not a fixed delivery promise.

# **24-week engineering roadmap**

Six months · 6 milestones · Guided implementation

1. **Weeks 1–2: Project Foundation**

   Milestone 1
   - Monorepo setup
   - React + TypeScript
   - Node.js + Express
   - Canvas initialization
   - Game loop
   - Shared package setup

   **Deliverable:** Running application with a functional canvas.
2. **Weeks 3–5: Game Engine**

   Milestone 2
   - Unit entities and factory
   - Unit spawning
   - Team management
   - Movement system
   - Combat system
   - Health and damage

   **Deliverable:** Working single-player battle simulator.
3. **Weeks 6–8: AI and Physics**

   Milestone 3
   - Targeting algorithms
   - State machines
   - A\* pathfinding
   - Spatial hashing
   - Collision detection
   - Battle balancing

   **Deliverable:** Intelligent battlefield with multiple unit types.
4. **Weeks 9–11: Full Game Experience**
   - Map editor
   - Terrain generation
   - Sprite animations
   - Sound effects
   - Game settings
   - Save/load configurations

   **Deliverable:** Complete solo sandbox game.
5. **Weeks 12–14: Backend Foundation**

   Milestone 4
   - MongoDB and Mongoose
   - Redis integration
   - Authentication
   - User management
   - Unit and map APIs
   - Battle setup APIs

   **Deliverable:** Functional full-stack application.
6. **Weeks 15–18: Multiplayer**

   Milestone 5
   - Socket.io authentication
   - Room management
   - Shared simulation
   - Server authority
   - State broadcasting
   - Reconnection and synchronization

   **Deliverable:** Real-time multiplayer battles.
7. **Weeks 19–21: Advanced Features**
   - Matchmaking
   - Battle replay
   - Player leaderboard
   - Battle history
   - Notifications
   - Admin operations

   **Deliverable:** Complete multiplayer platform.
8. **Weeks 22–24: Production Readiness**

   Milestone 6
   - Unit and integration tests
   - Socket load testing
   - Performance optimization
   - Docker and AWS
   - CI/CD pipelines
   - Monitoring and security

   **Deliverable:** Deployed production-ready application.

## **15. Weekly learning and implementation workflow**

We should not just write code and move on. Every module should teach you the underlying engineering concept.

Use this cycle for every feature:

\#chatgpt-mermaid-\_r_11p\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_11p\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_11p\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_11p\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_11p\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_11p\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_11p\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_11p\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_11p\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_11p\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_11p\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_11p\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_11p\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_11p\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_11p\_ p{margin:0;}#chatgpt-mermaid-\_r_11p\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_11p\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_11p\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_11p\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_11p\_ .label text,#chatgpt-mermaid-\_r_11p\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_11p\_ .node rect,#chatgpt-mermaid-\_r_11p\_ .node circle,#chatgpt-mermaid-\_r_11p\_ .node ellipse,#chatgpt-mermaid-\_r_11p\_ .node polygon,#chatgpt-mermaid-\_r_11p\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_11p\_ .rough-node .label text,#chatgpt-mermaid-\_r_11p\_ .node .label text,#chatgpt-mermaid-\_r_11p\_ .image-shape .label,#chatgpt-mermaid-\_r_11p\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_11p\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_11p\_ .rough-node .label,#chatgpt-mermaid-\_r_11p\_ .node .label,#chatgpt-mermaid-\_r_11p\_ .image-shape .label,#chatgpt-mermaid-\_r_11p\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_11p\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_11p\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_11p\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_11p\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_11p\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_11p\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_11p\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_11p\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_11p\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_11p\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_11p\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_11p\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_11p\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_11p\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_11p\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_11p\_ .icon-shape,#chatgpt-mermaid-\_r_11p\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_11p\_ .icon-shape p,#chatgpt-mermaid-\_r_11p\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_11p\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_11p\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_11p\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_11p\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_11p\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_11p\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_11p\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_11p\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_11p\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_11p\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_11p\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_11p\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_11p\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_11p\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_11p\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_11p\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_11p\_ .node rect,#chatgpt-mermaid-\_r_11p\_ .node circle,#chatgpt-mermaid-\_r_11p\_ .node ellipse,#chatgpt-mermaid-\_r_11p\_ .node polygon,#chatgpt-mermaid-\_r_11p\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_11p\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_11p\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_11p\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_11p\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_11p\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Understand RequirementLearn Core ConceptDesign ModuleDefine InterfacesImplement LogicWrite Unit TestsIntegrate ModulesDebug and OptimizeDocument and Review

For example, when implementing the targeting system:

| Step           | What you learn                    |
| -------------- | --------------------------------- |
| Requirement    | Find the closest enemy            |
| Concept        | Distance calculation              |
| Algorithm      | Nearest-neighbor search           |
| Design         | TargetingSystem class             |
| Implementation | TypeScript logic                  |
| Testing        | Different enemy positions         |
| Integration    | Connect with MovementSystem       |
| Optimization   | Spatial hashing                   |
| Interview      | Explain complexity and trade-offs |

## **16. Performance and production acceptance criteria**

We need measurable targets rather than simply saying the game works.

These are initial engineering targets to validate and revise through benchmarking.

| Metric                   | Initial target                                                  |
| ------------------------ | --------------------------------------------------------------- |
| Rendering                | 60 FPS target on agreed desktop hardware                        |
| Simulation               | 20 fixed ticks per second                                       |
| Solo mode                | 500 concurrent units in baseline benchmark                      |
| Multiplayer              | 2–4 players per room initially                                  |
| Snapshot synchronization | Approximately 5–10 updates/sec initially                        |
| API response             | p95 under 300 ms for normal read operations                     |
| Socket connection        | Successful authentication and room membership                   |
| Reconnection             | Recover from transient disconnects                              |
| Simulation consistency   | Same accepted commands produce consistent authoritative results |
| Testing                  | Critical game rules and API paths covered                       |
| Deployment               | Repeatable Docker-based deployment                              |

For performance, we'll measure rendering, simulation, networking and memory independently. A game running at 60 FPS with 50 units doesn't prove it can handle 500.

# **17. Production infrastructure architecture**

\#chatgpt-mermaid-\_r_120\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_120\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_120\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_120\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_120\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_120\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_120\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_120\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_120\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_120\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_120\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_120\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_120\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_120\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_120\_ p{margin:0;}#chatgpt-mermaid-\_r_120\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_120\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_120\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_120\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_120\_ .label text,#chatgpt-mermaid-\_r_120\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_120\_ .node rect,#chatgpt-mermaid-\_r_120\_ .node circle,#chatgpt-mermaid-\_r_120\_ .node ellipse,#chatgpt-mermaid-\_r_120\_ .node polygon,#chatgpt-mermaid-\_r_120\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_120\_ .rough-node .label text,#chatgpt-mermaid-\_r_120\_ .node .label text,#chatgpt-mermaid-\_r_120\_ .image-shape .label,#chatgpt-mermaid-\_r_120\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_120\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_120\_ .rough-node .label,#chatgpt-mermaid-\_r_120\_ .node .label,#chatgpt-mermaid-\_r_120\_ .image-shape .label,#chatgpt-mermaid-\_r_120\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_120\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_120\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_120\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_120\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_120\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_120\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_120\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_120\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_120\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_120\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_120\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_120\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_120\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_120\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_120\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_120\_ .icon-shape,#chatgpt-mermaid-\_r_120\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_120\_ .icon-shape p,#chatgpt-mermaid-\_r_120\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_120\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_120\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_120\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_120\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_120\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_120\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_120\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_120\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_120\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_120\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_120\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_120\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_120\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_120\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_120\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_120\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_120\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_120\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_120\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_120\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_120\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_120\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_120\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_120\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_120\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_120\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_120\_ .node rect,#chatgpt-mermaid-\_r_120\_ .node circle,#chatgpt-mermaid-\_r_120\_ .node ellipse,#chatgpt-mermaid-\_r_120\_ .node polygon,#chatgpt-mermaid-\_r_120\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_120\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_120\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_120\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_120\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_120\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}AWS InfrastructureFrontend HostingBackend Instance 1Backend Instance 2RedisMongoDB AtlasS3 Assets and ReplaysMonitoring and LoggingPlayersCloudFront / CDNApplication Load Balancer

### **Deployment responsibilities**

| Infrastructure    | Responsibility                |
| ----------------- | ----------------------------- |
| CloudFront        | Static asset delivery         |
| Frontend hosting  | React application             |
| Load balancer     | Backend traffic routing       |
| Backend instances | REST and Socket.io            |
| Redis             | Active state and coordination |
| MongoDB Atlas     | Persistent database           |
| S3                | Replay chunks and assets      |
| GitHub Actions    | CI/CD                         |
| Monitoring        | Logs, metrics and alerts      |

For the first release, one backend instance is enough. We will introduce multiple instances when load testing and availability requirements justify them. Multiplayer scaling needs sticky connections or compatible WebSocket routing, a shared Socket.io adapter and explicit simulation ownership.

# **18. Development standards and coding conventions**

Before writing thousands of lines of code, we should establish consistent engineering standards.

### **Naming conventions**

| Element         | Convention       | Example             |
| --------------- | ---------------- | ------------------- |
| Components      | PascalCase       | `GameCanvas.tsx`    |
| Classes         | PascalCase       | `BattleEngine.ts`   |
| Functions       | camelCase        | `calculateDamage()` |
| Variables       | camelCase        | `currentHealth`     |
| Interfaces      | PascalCase       | `UnitState`         |
| Types           | PascalCase       | `BattleResult`      |
| Constants       | UPPER_SNAKE_CASE | `MAX_UNITS`         |
| Database models | PascalCase       | `BattleRoom`        |
| API routes      | kebab-case       | `/battle-setups`    |
| Socket events   | namespace:action | `battle:start`      |

### **Engineering rules**

1. TypeScript strict mode enabled.
2. Avoid `any`; use proper interfaces and types.
3. Keep game logic independent of React.
4. Keep controllers thin.
5. Separate services and repositories.
6. Validate all external inputs.
7. Write tests alongside implementation.
8. Use Git feature branches and pull requests.
9. Document major architecture decisions.
10. Never commit secrets or environment files.

### **Environment configuration**

Frontend:

```
VITE_API_URL=http://localhost:5000/api/v1
VITE_SOCKET_URL=http://localhost:5000
```

Backend:

```
NODE_ENV=development
PORT=5000

MONGODB_URI=mongodb://localhost:27017/battle_simulator
REDIS_URL=redis://localhost:6379

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

FRONTEND_URL=http://localhost:5173
```

Use strong generated secrets outside development and validate all environment variables during server startup.

# **19. Final architecture summary**

# **Battle Simulator — Project Blueprint**

Finalized architecture

# **15**

**Frontend modules**

# **16**

**Backend modules**

# **4**

**Shared packages**

# **10**

**Database collections**

**Core architecture**

- Modular monolith backend
- Shared TypeScript game engine
- Server-authoritative multiplayer
- MongoDB persistent storage
- Redis operational storage
- Event-driven real-time communication
- Docker and AWS deployment

**Estimated development duration:** 24 weeks at 12–15 hours/week.

## **20. How we'll build this together**

I recommend we follow a strict guided development approach.

For every module, I'll teach you:

1. **Requirement analysis:** What are we building?
2. **Architecture:** Why does this module exist?
3. **Core concepts:** OOP, algorithms, data structures and design patterns.
4. **Folder structure:** Where should each file go?
5. **Implementation:** Build it incrementally.
6. **Code walkthrough:** Explain every important function.
7. **Testing:** Write positive, negative and edge-case tests.
8. **Integration:** Connect it with other modules.
9. **Optimization:** Explore production scenarios.
10. **Interview preparation:** Explain the implementation as an experienced developer.

We won't blindly copy-paste code. You'll implement it, understand it, debug it and eventually be able to explain the architectural decisions.

## **21. Let's start Phase 1**

Next development milestone

# **Phase 1 — Project Foundation**

**Week 1: Repository and development environment**

**Implementation checklist**

0/10 completed

Create the monorepo using pnpm workspaces

Initialize React + TypeScript + Vite

Initialize Node.js + Express + TypeScript

Create the shared game-engine package

Create the shared game-contracts package

Configure ESLint, Prettier and TypeScript strict mode

Configure Docker Compose for MongoDB and Redis

Build the initial HTML5 Canvas component

Implement the first GameLoop

Render the first battlefield grid

**First deliverable**

[Ranga — Tools for the people shipping indie games.](https://images.openai.com/static-rsc-4/h2KkKZQPiiXrAFWuA-y_OAR6hs2O2P6wbb09gVXQfDK-qS4LJu1alXRi0ovWu0GMgU813bnsJ5Qtu0Hkj5ZbQxEYWyVnAnARs0scSxzp2WcIssP_v_Q3bUoQAlPUOB0sykeKQudtShOVZaR94Swpx1N28J3idD2PU97lfp2fSqI?purpose=inline)

[ranga.ai](https://ranga.ai/?utm_source=chatgpt.com)

A working application that opens a battlefield canvas, renders a grid, supports camera sizing and runs an independently controlled game loop.

Start Phase 1 — Day 1&#x20;

**My recommendation:** Don't jump straight into multiplayer. First build a strong simulation engine. Once the solo battle works correctly, multiplayer becomes an extension of an already-tested engine rather than a second project built on unstable foundations.

That's the foundation we'll build on, da. 🚀