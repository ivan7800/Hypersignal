from pathlib import Path
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text(encoding='utf-8')
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+(root/'style.css').read_text(encoding='utf-8')+'</style>').replace('<link rel="manifest" href="manifest.webmanifest">','')
js='\n'.join((root/'src'/f).read_text(encoding='utf-8').replace('export {ZONES,zoneAt,profile};','').replace('export ','') for f in ('platform.js','core.js','render.js','audio.js','arcade.js','main.js'))
js=js.replace("import {isEnemy,enemyPose,obstacleX,ENEMIES,ZONES,zoneAt,profile,RING_HALF} from './core.js';",'')
js=js.replace("import {Game,LENGTH,MAX,BASE,HALF,clamp,lateralLimit,LEVELS,POWER_NAMES} from './core.js';import {Renderer,zoneAt} from './render.js';",'')
js=js.replace("import {AudioEngine,trackForLevel} from './audio.js';",'')
js=js.replace("import {Game,LEVELS,clamp} from './core.js';",'')
js=js.replace("import {ArcadeRun,MODE_INFO,ACHIEVEMENTS,readArcadeStats,saveArcadeStats,recordArcadeStage} from './arcade.js';",'')
js=js.replace("import {graphicsScale} from './platform.js';",'').replace("import {activeGamepad,padInput,readPlatformPrefs,savePlatformPrefs,nextEnabledOption,DEFAULT_MAPPING,normalizeMapping,readUniversal,saveUniversal,touchVisible,screenOrientation,PointerActions} from './platform.js';",'')
html=html.replace('<script type="module" src="src/main.js"></script>','<script type="module">'+js+'</script>')
(root/'JUGAR.html').write_text(html,encoding='utf-8')
