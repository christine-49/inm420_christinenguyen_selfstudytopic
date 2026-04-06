// ════════════════════════════════════════════════════════
//  PAC-MAN  –  Phaser 3 Implementation
//  game.js
// ════════════════════════════════════════════════════════

// ── Maze layout ──────────────────────────────────────────
// 0 = dot, 1 = wall, 2 = empty (no dot), 3 = power pellet,
// 4 = ghost house door, 5 = ghost house interior
const MAZE = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
  [1,3,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,3,1],
  [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1],
  [1,0,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,0,1],
  [1,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,0,1,1,1,1,1,2,1,1,2,1,1,1,1,1,0,1,1,1,1,1,1],
  [1,1,1,1,1,1,0,1,1,1,1,1,2,1,1,2,1,1,1,1,1,0,1,1,1,1,1,1],
  [1,1,1,1,1,1,0,1,1,2,2,2,2,2,2,2,2,2,2,1,1,0,1,1,1,1,1,1],
  [1,1,1,1,1,1,0,1,1,2,1,1,1,5,5,1,1,1,2,1,1,0,1,1,1,1,1,1],
  [1,1,1,1,1,1,0,1,1,2,1,5,5,5,5,5,5,1,2,1,1,0,1,1,1,1,1,1],
  [2,2,2,2,2,2,0,2,2,2,1,5,5,5,5,5,5,1,2,2,2,0,2,2,2,2,2,2],
  [1,1,1,1,1,1,0,1,1,2,1,5,5,5,5,5,5,1,2,1,1,0,1,1,1,1,1,1],
  [1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1],
  [1,1,1,1,1,1,0,1,1,2,2,2,2,2,2,2,2,2,2,1,1,0,1,1,1,1,1,1],
  [1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1],
  [1,1,1,1,1,1,0,1,1,2,1,1,1,1,1,1,1,1,2,1,1,0,1,1,1,1,1,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
  [1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,0,1,1,1,1,1,0,1,1,1,1,0,1],
  [1,3,0,0,1,1,0,0,0,0,0,0,0,2,2,0,0,0,0,0,0,0,1,1,0,0,3,1],
  [1,1,1,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,1,1],
  [1,1,1,0,1,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,1,1],
  [1,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,1],
  [1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1],
  [1,0,1,1,1,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1,1,1,1,1,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

const COLS = MAZE[0].length;  // 28
const ROWS = MAZE.length;     // 31
const TS   = 20;              // tile size in pixels
const W    = COLS * TS;       // 560
const H    = ROWS * TS;       // 620

// ── Colours ──────────────────────────────────────────────
const C = {
  wall:       0x1a1aff,
  wallEdge:   0x5555ff,
  dot:        0xffddaa,
  pellet:     0xffddaa,
  pacman:     0xffdd00,
  ghostHouse: 0x1a1aff,
  ghostDoor:  0xff69b4,
  frightened: 0x0000cc,
  frightenedW:0xffffff,
  eaten:      0x00ffff,
  blinky:     0xff0000,
  pinky:      0xffb8de,
  inky:       0x00ffff,
  clyde:      0xffb852,
};

// ── Ghost names & start tiles ─────────────────────────────
const GHOST_CFG = [
  { name:'blinky', color: C.blinky, startCol:13, startRow:11, scatter:{col:25,row:0}  },
  { name:'pinky',  color: C.pinky,  startCol:13, startRow:13, scatter:{col:2, row:0}  },
  { name:'inky',   color: C.inky,   startCol:11, startRow:13, scatter:{col:27,row:30} },
  { name:'clyde',  color: C.clyde,  startCol:15, startRow:13, scatter:{col:0, row:30} },
];

// ── Direction vectors ─────────────────────────────────────
const DIR = {
  LEFT:  { x:-1, y: 0 },
  RIGHT: { x: 1, y: 0 },
  UP:    { x: 0, y:-1 },
  DOWN:  { x: 0, y: 1 },
};
const DIR_KEYS = Object.keys(DIR);

// ────────────────────────────────────────────────────────
//  Utility helpers
// ────────────────────────────────────────────────────────
function isTunnelTile(col, row){
  // Row 14 is the tunnel corridor — col 0 and col 27 are the exit tiles
  return row === 14 && (col === 0 || col === COLS-1);
}
function tileCenter(col, row){ return { x: col*TS + TS/2, y: row*TS + TS/2 }; }
function pixToTile(px,py){ return { col: Math.floor(px/TS), row: Math.floor(py/TS) }; }
function dist(a,b){ return Math.abs(a.col-b.col)+Math.abs(a.row-b.row); }
function isWalkable(col,row){
  if(col<0||col>=COLS||row<0||row>=ROWS) return false;
  const t = MAZE[row][col];
  return t!==1;          // walls block
}
function isWalkableForGhost(col,row,fromDir){
  if(col<0||col>=COLS||row<0||row>=ROWS) return false;
  const t = MAZE[row][col];
  if(t===1) return false;
  // ghost house door: only ghosts exiting may pass upward
  return true;
}

// ────────────────────────────────────────────────────────
//  Phaser Scene
// ────────────────────────────────────────────────────────
class GameScene extends Phaser.Scene {
  constructor(){ super({ key:'GameScene' }); }

  // ── init ─────────────────────────────────────────────
  init(data){
    this.level      = (data && data.level) || 1;
    this.score      = (data && data.score) || 0;
    this.lives      = (data && data.lives !== undefined) ? data.lives : 3;
    this.highScore  = parseInt(localStorage.getItem('pmHigh')||'0',10);
  }

  // ── create ───────────────────────────────────────────
  create(){
    this._buildMazeState();
    this._drawMaze();
    this._spawnDots();
    this._spawnPacman();
    this._spawnGhosts();
    this._setupInput();
    this._setupUI();
    this._setupTimers();

    // Game state
    this.gameRunning   = false;
    this.frightened    = false;
    this.frightenTimer = 0;
    this.frightenBlink = false;
    this.ghostMode     = 'scatter'; // scatter | chase
    this.ghostModeTimer= 0;
    this.ghostModePhase= 0;
    // scatter/chase phase durations (seconds)
    this.modeDurations = [7,20,7,20,5,20,5,99999];

    this.dotCount = this.dots.countActive(true);
    this.totalDots= this.dotCount;

    // Show start overlay
    showOverlay('READY!', 'USE ARROW KEYS OR WASD\nTO MOVE PAC-MAN', 'START GAME', ()=>{
      this.gameRunning = true;
      hideOverlay();
    });
  }

  // ── Build in-memory maze copy ─────────────────────────
  _buildMazeState(){
    this.mazeState = MAZE.map(r=>[...r]);
  }

  // ── Draw walls ───────────────────────────────────────
  _drawMaze(){
    const gfx = this.add.graphics();
    for(let r=0;r<ROWS;r++){
      for(let c=0;c<COLS;c++){
        const t = MAZE[r][c];
        const x = c*TS, y = r*TS;
        if(t===1){
          // Filled wall
          gfx.fillStyle(C.wall,1);
          gfx.fillRect(x,y,TS,TS);
          // Inner border highlight
          gfx.lineStyle(1, C.wallEdge, 0.6);
          gfx.strokeRect(x+1,y+1,TS-2,TS-2);
        } else if(t===5){
          // Ghost house interior
          gfx.fillStyle(0x000030,1);
          gfx.fillRect(x,y,TS,TS);
        } else if(t===4){
          // Ghost house door
          gfx.fillStyle(C.ghostDoor,1);
          gfx.fillRect(x, y+TS/2-1, TS, 3);
        }
      }
    }
  }

  // ── Spawn dots & power pellets ────────────────────────
  _spawnDots(){
    this.dots    = this.add.group();
    this.pellets = this.add.group();

    for(let r=0;r<ROWS;r++){
      for(let c=0;c<COLS;c++){
        const t = MAZE[r][c];
        const {x,y} = tileCenter(c,r);
        if(t===0){
          const dot = this.add.circle(x,y,2,C.dot);
          this.dots.add(dot);
        } else if(t===3){
          const p = this.add.circle(x,y,5,C.pellet);
          this.pellets.add(p);
          // pulse tween
          this.tweens.add({ targets:p, alpha:0, duration:400, yoyo:true, repeat:-1 });
        }
      }
    }
  }

  // ── Spawn Pac-Man ─────────────────────────────────────
  _spawnPacman(){
    const {x,y} = tileCenter(13,23);
    this.pac = {
      x, y,
      col: 13, row: 23,
      dir:  DIR.LEFT,
      next: DIR.LEFT,
      speed: 2.5 + this.level*0.15,
      dead: false,
      mouthAngle: 0.15,
      mouthDir: 1,
    };
    this.pacGfx = this.add.graphics();
    this._drawPacman();
  }

  _drawPacman(){
    const p   = this.pac;
    const gfx = this.pacGfx;
    gfx.clear();
    if(p.dead) return;

    // Determine rotation from direction
    let angle = 0;
    if(p.dir===DIR.RIGHT) angle=0;
    else if(p.dir===DIR.LEFT) angle=Math.PI;
    else if(p.dir===DIR.UP) angle=-Math.PI/2;
    else if(p.dir===DIR.DOWN) angle=Math.PI/2;

    const mouth = p.mouthAngle * Math.PI;
    gfx.fillStyle(C.pacman, 1);
    gfx.beginPath();
    gfx.moveTo(p.x, p.y);
    gfx.arc(p.x, p.y, 8, angle+mouth, angle+2*Math.PI-mouth, false);
    gfx.closePath();
    gfx.fillPath();
  }

  // ── Spawn Ghosts ──────────────────────────────────────
  _spawnGhosts(){
    this.ghosts = GHOST_CFG.map((cfg,i)=>{
      const sc = cfg.startCol, sr = cfg.startRow;
      const {x,y} = tileCenter(sc, sr);
      const initDir = DIR.LEFT;
      const g = {
        ...cfg, x, y,
        col: sc, row: sr,
        fromCol: sc, fromRow: sr,
        toCol:   sc + initDir.x,
        toRow:   sr + initDir.y,
        progress: 0,
        dir: initDir,
        speed: 2.0 + this.level*0.1,
        state: i===0 ? 'chase' : 'house',
        frightened: false,
        frightenBlink: false,
        eaten: false,
        exitDelay: i * 4000,
        exitTimer: 0,
      };
      g.gfx = this.add.graphics();
      this._drawGhost(g);
      return g;
    });
  }

  _drawGhost(g){
    g.gfx.clear();
    const x=g.x, y=g.y;

    let bodyColor = g.color;
    if(g.eaten){ bodyColor = 0x000000; }
    else if(g.frightened){
      bodyColor = g.frightenBlink ? C.frightenedW : C.frightened;
    }

    const r = 8;
    // Body (half circle top + rectangular bottom with bumps)
    g.gfx.fillStyle(bodyColor,1);
    g.gfx.beginPath();
    g.gfx.arc(x,y-1,r,Math.PI,0,false);
    // Bottom with 3 bumps
    const bw = (r*2)/3;
    g.gfx.lineTo(x+r, y+r);
    g.gfx.arc(x+r-bw/2, y+r, bw/2, 0, Math.PI, false);
    g.gfx.arc(x,       y+r, bw/2, 0, Math.PI, false);
    g.gfx.arc(x-r+bw/2, y+r, bw/2, 0, Math.PI, false);
    g.gfx.lineTo(x-r, y-1);
    g.gfx.closePath();
    g.gfx.fillPath();

    if(g.eaten){
      // Eyes only (white with coloured pupils looking in move direction)
      const eyeOX = [-3,3];
      eyeOX.forEach(ox=>{
        g.gfx.fillStyle(0xffffff,1);
        g.gfx.fillCircle(x+ox, y-2, 3);
        g.gfx.fillStyle(0x0000cc,1);
        g.gfx.fillCircle(x+ox+g.dir.x*1.5, y-2+g.dir.y*1.5, 1.5);
      });
    } else if(g.frightened){
      // frightened face
      const fc = g.frightenBlink ? 0xff0000 : 0xffffff;
      g.gfx.fillStyle(fc,1);
      g.gfx.fillRect(x-4,y-1,3,2);
      g.gfx.fillRect(x+1,y-1,3,2);
      // wavy mouth
      for(let i=-3;i<3;i++){
        g.gfx.fillRect(x+i, y+2+(i%2===0?1:0), 1, 2);
      }
    } else {
      // Normal eyes
      const eyeOX = [-3,3];
      eyeOX.forEach(ox=>{
        g.gfx.fillStyle(0xffffff,1);
        g.gfx.fillCircle(x+ox, y-2, 3);
        g.gfx.fillStyle(0x0000cc,1);
        g.gfx.fillCircle(x+ox+g.dir.x*1.5, y-2+g.dir.y*1.5, 1.5);
      });
    }
  }

  // ── Input ─────────────────────────────────────────────
  _setupInput(){
    this.keys = this.input.keyboard.addKeys({
      up:    Phaser.Input.Keyboard.KeyCodes.UP,
      down:  Phaser.Input.Keyboard.KeyCodes.DOWN,
      left:  Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      w:     Phaser.Input.Keyboard.KeyCodes.W,
      s:     Phaser.Input.Keyboard.KeyCodes.S,
      a:     Phaser.Input.Keyboard.KeyCodes.A,
      d:     Phaser.Input.Keyboard.KeyCodes.D,
    });
  }

  // ── UI (DOM bindings) ──────────────────────────────────
  _setupUI(){
    this._updateScoreDOM();
    this._updateLivesDOM();
  }

  _updateScoreDOM(){
    const el = document.getElementById('score-display');
    const hi = document.getElementById('high-score-display');
    if(el) el.textContent = String(this.score).padStart(2,'0');
    if(hi) hi.textContent = String(Math.max(this.score,this.highScore)).padStart(2,'0');
  }

  _updateLivesDOM(){
    const el = document.getElementById('lives-display');
    if(!el) return;
    el.innerHTML = '';
    for(let i=0;i<this.lives;i++){
      const icon = document.createElement('div');
      icon.className = 'life-icon';
      el.appendChild(icon);
    }
  }

  // ── Timers ────────────────────────────────────────────
  _setupTimers(){
    // Ghost mode cycle timer (handled in update)
    this.ghostModeElapsed = 0;
  }

  // ── update (game loop) ────────────────────────────────
  update(time, delta){
    if(!this.gameRunning) return;

    const dt = delta / 1000; // seconds

    this._handleInput();
    this._movePacman(dt);
    this._animatePacman();
    this._updateGhostMode(dt);
    this._moveGhosts(dt);
    this._checkDotCollision();
    this._checkGhostCollision();
    this._checkWin();
    this._updateFrightened(dt);
    this._drawPacman();
    this.ghosts.forEach(g=>this._drawGhost(g));
  }

  // ── Input handling ────────────────────────────────────
  _handleInput(){
    const k = this.keys;
    if(k.left.isDown  || k.a.isDown)  this.pac.next = DIR.LEFT;
    if(k.right.isDown || k.d.isDown)  this.pac.next = DIR.RIGHT;
    if(k.up.isDown    || k.w.isDown)  this.pac.next = DIR.UP;
    if(k.down.isDown  || k.s.isDown)  this.pac.next = DIR.DOWN;
  }

  // ── Pac-Man movement ──────────────────────────────────
  _movePacman(dt){
    const p   = this.pac;
    if(p.dead) return;

    const speed = p.speed * TS; // pixels per second
    const dist  = speed * dt;

    // Try buffered direction first
    if(this._canTurn(p.col, p.row, p.x, p.y, p.next)){
      p.dir = p.next;
    }

    // Move in current direction
    if(this._canMove(p.col, p.row, p.x, p.y, p.dir)){
      p.x += p.dir.x * dist;
      p.y += p.dir.y * dist;

      // Tunnel wrap — teleport when fully off either edge
      if(p.x < -TS/2){
        p.x   = W - TS/2;
        p.col = COLS - 1;
      } else if(p.x > W + TS/2){
        p.x   = TS/2;
        p.col = 0;
      }

      // Snap to grid tile tracking
      p.col = Math.floor(p.x / TS);
      p.row = Math.floor(p.y / TS);
    } else {
      // Align to tile center
      const tc = tileCenter(p.col, p.row);
      p.x = tc.x;
      p.y = tc.y;
    }
  }

  _canTurn(col,row,px,py,dir){
    // Must be close enough to tile center to turn
    const tc = tileCenter(col,row);
    const snap = 3;
    if(Math.abs(px-tc.x)>snap || Math.abs(py-tc.y)>snap) return false;
    const nc = col+dir.x, nr = row+dir.y;
    return isWalkable(nc,nr);
  }

  _canMove(col,row,px,py,dir){
    const tc = tileCenter(col,row);
    // If moving toward the centre of current tile, always ok
    const towardCenter = (dir.x*(tc.x-px) + dir.y*(tc.y-py)) > 0;
    if(towardCenter) return true;
    // Tunnel row: always allow horizontal exit off either edge
    if(isTunnelTile(col,row)) return true;
    // Check next tile
    const nc = col+dir.x, nr = row+dir.y;
    return isWalkable(nc,nr);
  }

  // ── Pacman mouth animation ────────────────────────────
  _animatePacman(){
    const p = this.pac;
    p.mouthAngle += 0.04 * p.mouthDir;
    if(p.mouthAngle >= 0.25) p.mouthDir = -1;
    if(p.mouthAngle <= 0.01) p.mouthDir =  1;
  }

  // ── Ghost mode cycling ────────────────────────────────
  _updateGhostMode(dt){
    this.ghostModeElapsed += dt;
    const phase = this.ghostModePhase;
    if(phase < this.modeDurations.length && this.ghostModeElapsed >= this.modeDurations[phase]){
      this.ghostModePhase++;
      this.ghostModeElapsed = 0;
      this.ghostMode = this.ghostModePhase % 2 === 0 ? 'scatter' : 'chase';
    }
  }

  // ── Ghost AI & movement ───────────────────────────────
  // Ghosts are strictly tile-locked. Each ghost stores:
  //   col, row      – current tile (integer)
  //   x, y          – pixel position (lerps to next tile center)
  //   dir           – current movement direction (the one they are MOVING in)
  //   nextDir       – direction chosen at last intersection (for next tile)
  //   progress      – 0..1 fraction of travel between current tile center → next tile center
  _moveGhosts(dt){
    const p = this.pac;
    this.ghosts.forEach((g,i) => {

      // ── House: wait, then begin exiting ──────────────────
      if(g.state==='house'){
        g.exitTimer += dt*1000;
        if(g.exitTimer >= g.exitDelay){
          g.state   = 'exiting';
          g.exitPhase = 'up';       // first move up to row 12 (door row)
          g.x = tileCenter(13,13).x;
          g.y = tileCenter(13,13).y;
          g.col = 13; g.row = 13;
          g.progress = 0;
          g.dir = DIR.UP;
          g.nextDir = DIR.UP;
        }
        return;
      }

      // ── Exiting: glide straight up through door ───────────
      if(g.state==='exiting'){
        const spd = g.speed * TS * dt;
        g.y -= spd;
        if(g.y <= tileCenter(13,11).y){
          g.y   = tileCenter(13,11).y;
          g.x   = tileCenter(13,11).x;
          g.col = 13; g.row = 11;
          g.state   = 'chase';
          g.dir     = DIR.LEFT;
          g.nextDir = DIR.LEFT;
          g.progress = 0;
          g.fromCol  = 13; g.fromRow = 11;
          g.toCol    = 12; g.toRow   = 11;
        }
        return;
      }

      // ── Returning (eaten): beeline straight to house entry ─
      if(g.state==='returning'){
        const destX = tileCenter(13,11).x;
        const destY = tileCenter(13,11).y;
        const dx = destX - g.x, dy = destY - g.y;
        const d  = Math.sqrt(dx*dx+dy*dy);
        const spd = g.speed * TS * dt * 3;
        if(d <= spd){
          // Arrived above house – glide down into it
          g.x = destX; g.y = destY;
          g.col = 13;  g.row = 13;
          g.state      = 'house';
          g.eaten      = false;
          g.frightened = false;
          g.frightenBlink = false;
          g.exitTimer  = 0;
          g.exitDelay  = 2000;
        } else {
          g.x += (dx/d)*spd;
          g.y += (dy/d)*spd;
        }
        return;
      }

      // ── Normal movement (chase / scatter) ─────────────────
      // Ghosts move between tile centres.  `progress` tracks 0→1 along
      // the segment from (fromCol,fromRow) to (toCol,toRow).
      // When progress reaches 1 they have arrived at the next tile,
      // which becomes the new current tile, and we immediately choose
      // the tile AFTER that to head for next.

      const speed    = (g.frightened ? g.speed * 0.5 : g.speed) * TS; // px/s
      g.progress    += (speed * dt) / TS;   // advance by fraction of a tile

      if(g.progress >= 1){
        // Commit to the tile we were heading for
        g.progress -= 1;   // carry over overshoot (keeps speed smooth)
        g.col = g.toCol;
        g.row = g.toRow;
        g.fromCol = g.col;
        g.fromRow = g.row;

        // Tunnel wrap
        if(g.col < 0){
          g.col     = COLS - 1;
          g.fromCol = COLS - 1;
        } else if(g.col >= COLS){
          g.col     = 0;
          g.fromCol = 0;
        }

        // Now choose the NEXT tile to head for (decision at new tile)
        const target = this._getGhostTarget(g, i, p);
        g.dir    = this._chooseGhostDir(g, target);
        g.toCol  = g.col + g.dir.x;
        g.toRow  = g.row + g.dir.y;
        g.fromCol = g.col;
        g.fromRow = g.row;
      }

      // Lerp pixel position between fromTile → toTile
      const from = tileCenter(g.fromCol, g.fromRow);
      const to   = tileCenter(g.toCol,   g.toRow);
      const pr   = Math.min(g.progress, 1);
      g.x = from.x + (to.x - from.x) * pr;
      g.y = from.y + (to.y - from.y) * pr;
    });
  }

  // Return the target tile for ghost i
  _getGhostTarget(g, i, p){
    if(g.frightened){
      // Random corner-ish target changes each tile – makes movement unpredictable
      return {
        col: Phaser.Math.Between(1, COLS-2),
        row: Phaser.Math.Between(1, ROWS-2)
      };
    }
    if(this.ghostMode === 'scatter'){
      return g.scatter;
    }
    // Chase mode
    return this._ghostTarget(g, i, p);
  }

  // Choose best direction toward target from current tile, no reversal
  _chooseGhostDir(g, target){
    const reverse = { x: -g.dir.x, y: -g.dir.y };

    // Priority order: UP, LEFT, DOWN, RIGHT (classic pac-man tie-break)
    const priority = [DIR.UP, DIR.LEFT, DIR.DOWN, DIR.RIGHT];

    const options = priority.filter(d => {
      // No reversing
      if(d.x === reverse.x && d.y === reverse.y) return false;
      const nc = g.col + d.x;
      const nr = g.row + d.y;
      // Allow tunnel exit (row 14, moving off left/right edge)
      if(isTunnelTile(g.col, g.row) && nr === g.row) return true;
      // Must be in bounds
      if(nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) return false;
      const tile = MAZE[nr][nc];
      // Can't enter walls
      if(tile === 1) return false;
      // Can't enter ghost house interior when chasing (only when exiting/returning)
      if(tile === 5) return false;
      return true;
    });

    if(options.length === 0){
      // Forced reversal (dead end)
      return reverse;
    }

    if(g.frightened){
      return options[Phaser.Math.Between(0, options.length-1)];
    }

    // Pick the option whose destination tile is CLOSEST to target (Euclidean)
    let best = options[0];
    let bestDist = Infinity;
    for(const d of options){
      const nc = g.col + d.x, nr = g.row + d.y;
      const dx = nc - target.col, dy = nr - target.row;
      const dd = dx*dx + dy*dy;   // squared Euclidean – no sqrt needed
      if(dd < bestDist){
        bestDist = dd;
        best = d;
      }
    }
    return best;
  }

  _ghostTarget(g,i,p){
    switch(i){
      case 0: // Blinky – directly at pac
        return {col:p.col, row:p.row};
      case 1: // Pinky – 4 tiles ahead of pac
        return {col:p.col+p.dir.x*4, row:p.row+p.dir.y*4};
      case 2: // Inky – complex: blinky + offset
        return {col:p.col+p.dir.x*2, row:p.row+p.dir.y*2};
      case 3: // Clyde – chase if far, scatter if close
        const d = dist({col:g.col,row:g.row},{col:p.col,row:p.row});
        return d>8 ? {col:p.col,row:p.row} : g.scatter;
      default:
        return {col:p.col,row:p.row};
    }
  }

  // ── Dot collision ─────────────────────────────────────
  _checkDotCollision(){
    const p = this.pac;
    if(p.dead) return;

    // Dots
    this.dots.getChildren().forEach(dot=>{
      if(!dot.active) return;
      if(Phaser.Math.Distance.Between(p.x,p.y,dot.x,dot.y) < TS*0.55){
        dot.destroy();
        this.score += 10;
        this._updateScoreDOM();
        // Flash score pop
        this._scorePopup(dot.x,dot.y,'+10',0xffffff);
      }
    });

    // Power pellets
    this.pellets.getChildren().forEach(pellet=>{
      if(!pellet.active) return;
      if(Phaser.Math.Distance.Between(p.x,p.y,pellet.x,pellet.y) < TS*0.7){
        pellet.destroy();
        this.score += 50;
        this._updateScoreDOM();
        this._scorePopup(pellet.x,pellet.y,'+50',0xffdd00);
        this._activateFrightened();
      }
    });
  }

  _activateFrightened(){
    const duration = Math.max(6 - this.level*0.5, 2);
    this.frightenTimer = duration;
    this.frightened = true;
    this.frightenBlink = false;
    this.ghostEatValue = 200;

    this.ghosts.forEach(g=>{
      if(g.state==='chase' || g.state==='scatter'){
        g.frightened = true;
        // Force a reversal next intersection by swapping from/to tiles
        const tmp = { col: g.fromCol, row: g.fromRow };
        g.fromCol = g.toCol; g.fromRow = g.toRow;
        g.toCol   = tmp.col; g.toRow   = tmp.row;
        g.progress = 1 - g.progress;
        g.dir = { x: -g.dir.x, y: -g.dir.y };
      }
    });
  }

  _updateFrightened(dt){
    if(!this.frightened) return;
    this.frightenTimer -= dt;
    if(this.frightenTimer <= 0){
      this.frightened = false;
      this.ghosts.forEach(g=>{ g.frightened=false; g.frightenBlink=false; });
      return;
    }
    // Blink warning at last 2 seconds
    if(this.frightenTimer < 2){
      this.frightenBlink = !this.frightenBlink;
      this.ghosts.forEach(g=>{ if(g.frightened) g.frightenBlink = this.frightenBlink; });
    }
  }

  // ── Ghost collision ───────────────────────────────────
  _checkGhostCollision(){
    const p = this.pac;
    if(p.dead) return;

    this.ghosts.forEach(g=>{
      if(g.state!=='chase'&&g.state!=='scatter') return;
      const d = Phaser.Math.Distance.Between(p.x,p.y,g.x,g.y);
      if(d > TS*0.7) return;

      if(g.frightened && !g.eaten){
        // Eat ghost
        g.eaten = true;
        g.frightened = false;
        g.frightenBlink = false;
        g.state = 'returning';
        this.score += this.ghostEatValue;
        this._scorePopup(g.x,g.y,'+'+this.ghostEatValue,C.eaten);
        this.ghostEatValue *= 2;
        this._updateScoreDOM();
      } else if(!g.frightened && !g.eaten){
        // Pac-Man dies
        this._pacDie();
      }
    });
  }

  // ── Pac death ─────────────────────────────────────────
  _pacDie(){
    if(this.pac.dead) return;
    this.pac.dead = true;
    this.gameRunning = false;

    // Death animation
    this.tweens.add({
      targets: this.pacGfx,
      alpha: 0,
      duration: 600,
      ease: 'Power2',
      onComplete: ()=>{
        this.lives--;
        this._updateLivesDOM();
        if(this.lives <= 0){
          this._gameOver();
        } else {
          this.time.delayedCall(500, ()=>{
            this.scene.restart({ level:this.level, score:this.score, lives:this.lives });
          });
        }
      }
    });
  }

  // ── Win check ─────────────────────────────────────────
  _checkWin(){
    if(this.dots.countActive(true) + this.pellets.countActive(true) === 0){
      this.gameRunning = false;
      this.time.delayedCall(1200, ()=>{
        this.scene.restart({ level:this.level+1, score:this.score, lives:this.lives });
      });
      // Flash level clear
      const txt = this.add.text(W/2, H/2, 'LEVEL CLEAR!', {
        fontFamily:"'Press Start 2P'", fontSize:18, color:'#00ffff',
        stroke:'#000', strokeThickness:4
      }).setOrigin(0.5);
      this.tweens.add({ targets:txt, alpha:0, duration:300, yoyo:true, repeat:3 });
    }
  }

  // ── Game over ─────────────────────────────────────────
  _gameOver(){
    if(this.score > this.highScore){
      localStorage.setItem('pmHigh', String(this.score));
    }
    const s = this.score;
    showOverlay('GAME OVER', `SCORE: ${s}\nHIGH SCORE: ${Math.max(s,this.highScore)}`, 'PLAY AGAIN', ()=>{
      hideOverlay();
      this.scene.restart({ level:1, score:0, lives:3 });
    });
  }

  // ── Score popup ───────────────────────────────────────
  _scorePopup(x,y,text,color){
    const hex = '#'+color.toString(16).padStart(6,'0');
    const t = this.add.text(x,y,text,{
      fontFamily:"'Press Start 2P'", fontSize:8, color:hex
    }).setOrigin(0.5);
    this.tweens.add({
      targets:t, y:y-20, alpha:0, duration:700,
      ease:'Power1',
      onComplete:()=>t.destroy()
    });
  }
}

// ════════════════════════════════════════════════════════
//  Phaser Config & Boot
// ════════════════════════════════════════════════════════
const config = {
  type: Phaser.AUTO,
  width:  W,
  height: H,
  backgroundColor: '#000000',
  parent: 'game-container',
  scene: [GameScene],
  pixelArt: true,
  antialias: false,
};

const game = new Phaser.Game(config);

// ════════════════════════════════════════════════════════
//  Overlay helpers (DOM)
// ════════════════════════════════════════════════════════
function showOverlay(title, sub, btnLabel, onStart){
  const overlay  = document.getElementById('overlay');
  const titleEl  = document.getElementById('overlay-title');
  const subEl    = document.getElementById('overlay-sub');
  const btn      = document.getElementById('overlay-btn');

  titleEl.textContent = title;
  subEl.textContent   = sub;
  btn.textContent     = btnLabel;
  overlay.classList.remove('hidden');

  // Remove old listeners
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);
  newBtn.addEventListener('click', onStart);

  // Also start on Space / Enter
  function keyStart(e){
    if(e.key===' '||e.key==='Enter'){
      document.removeEventListener('keydown',keyStart);
      onStart();
    }
  }
  document.addEventListener('keydown', keyStart);
}

function hideOverlay(){
  document.getElementById('overlay').classList.add('hidden');
}
