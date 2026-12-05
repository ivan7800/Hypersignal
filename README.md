# HYPER SIGNAL 81 — Complete Edition 2.0 GOLD

Arcade 3D de avance automático con código, gráficos y audio propios, inspirado en las mecánicas generales de Polybius (2017). Proyecto independiente sin afiliación con Llamasoft.

## Jugar

**https://ivan7800.github.io/Hypersignal/**

También puedes abrir `JUGAR.html` o ejecutar `start-windows.bat` / `start-linux.sh` con Python 3.

- 50 niveles, 8 arquitecturas, 30 enemigos, 12 potenciadores, 25 temas procedurales.
- Normal (campaña), Pure (puntuación continua) y Endurance (supervivencia).
- Normal: Relajado, Equilibrado (predeterminado) y Clásico. Desbloqueos compartidos y récords separados.
- Teclado: flechas/A/D, espacio, W/arriba y P/Escape.
- Mando estándar: stick/cruceta, A/RT, B y Start; botones reasignables.
- Táctil: arrastre o botones simultáneos de dirección, disparo y salto, con tamaño y visibilidad configurables.
- Resolución configurable, color estable, halo neón y volumen independiente.
- PWA instalable en navegadores compatibles, caché offline tras precarga. En iPhone/iPad: Safari → Compartir → Añadir a pantalla de inicio.

## Versión y calidad

2.0.0 GOLD es la edición aprobada por el propietario tras su valoración positiva de R16. No introduce cambios en la jugabilidad. Se mantienen los identificadores de almacenamiento: progreso, récords y ajustes existentes. Pure y Endurance no permiten recuperar una partida continua tras cerrar el navegador.

R16 superó 121 pruebas de Node, la reproducción del HTML autónomo y las pruebas de Chromium, Firefox y WebKit. La CI vuelve a comprobar la edición de lanzamiento. Las pruebas de navegador emuladas no acreditan rendimiento ni compatibilidad universal en dispositivos físicos. El propietario ha aprobado el lanzamiento, pero no se han documentado mediciones de FPS ni una matriz de dispositivos físicos ni una partida humana completa. Consulta [aceptación y límites](docs/ACCEPTANCE.md).

## Desarrollo

`main` es la rama de referencia. Ejecutar `npm test` y `python3 tools/build-standalone.py` antes de publicar. Mantener las rutas relativas de Pages y la caché aislada. El mantenimiento posterior se limitará a defectos reproducibles y mejoras justificadas. Conservar los perfiles de dificultad, controles, campaña y datos de guardado.
