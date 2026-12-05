# HYPER SIGNAL 81 — R16

Arcade 3D de avance automático con código, gráficos y audio propios, inspirado en las mecánicas generales de Polybius (2017). Proyecto independiente sin afiliación con Llamasoft.

## Jugar

https://ivan7800.github.io/Hypersignal/.

Abrir `JUGAR.html` directamente o ejecutar `start-windows.bat` / `start-linux.sh` con Python 3.

- 50 niveles, 8 familias geométricas, 30 enemigos, 12 potenciadores y 25 temas procedurales.
- Flechas o A/D para pilotar, espacio para disparar, W/arriba para saltar, P/Escape para pausa. Mando: stick, A/RT, B y Start. Táctil: arrastrar y botón de salto.
- R10 añade tres modos y récords independientes. GPU física, mando y PWA publicada pendientes de aceptación.

## Desarrollo

`main` es la rama de referencia. Mantener el código modular, la edición autónoma y las rutas relativas para Pages. Modos: Normal (selección desbloqueada), Pure (50 sectores desde el primero, puntuación y escudos acumulados), Endurance (tres escudos, sin recuperación). Los modos continuos no se guardan al cerrar el navegador; el progreso de Normal y estadísticas sí. R11 añade selección de mando conectado, cruceta, zona muerta configurable, botones táctiles simultáneos, perfiles de resolución y controles de instalación y pantalla completa. La caché se prepara tras la primera visita por HTTPS; la instalación depende del navegador. La compatibilidad física y la prueba offline publicada están pendientes. R12 añade pruebas adversariales, recuperación del contexto WebGL, manejo de entradas inválidas, navegación de selectores mediante cruceta y comprobaciones de navegador con Playwright en CI. La aceptación en dispositivos físicos, la mezcla musical y el parecido jugable con la referencia siguen pendientes.



R13 añade ocho familias de materiales geométricos, marcas de aproximación a puertas, perspectiva dependiente de velocidad y nuevos detalles de nave. El modo de color estable mantiene la perspectiva fija. No modifica la simulación ni el contenido de campaña.

R14 diferencia los 21 modelos anteriormente parametrizados mediante geometrías originales explícitas, añade indicadores de blindaje, efectos locales por evento y marcas de transición entre sectores. Conserva todos los patrones, colisiones y puntuaciones. La calidad artística y el rendimiento en GPU física requieren aceptación manual.

R15: Normal permite Relajado (disparo automático y recuperación 2 escudos por cuarto), Equilibrado (predeterminado: velocidad gradual, margen de puerta mayor y recuperación de 1 escudo por cuarto), Clásico (reglas anteriores). Tres recuperaciones máximas por nivel, nunca resucitan. Desbloqueos compartidos y récords separados por dificultad; Pure/Endurance mantienen reglas clásicas. No se garantiza dificultad humana mediante pruebas automáticas.

R16: controles táctiles automáticos, visibles u ocultos, tres tamaños, márgenes seguros, orientación adaptable y reasignación de disparo/salto/pausa para mandos con distribución estándar. Se guarda la configuración. CI incorpora Chromium, Firefox y WebKit; WebKit de escritorio emulado no equivale a Safari real de iOS. El juego sigue siendo una candidata a GOLD hasta aceptación física.
