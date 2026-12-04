# HYPER SIGNAL 81 — R10

Arcade 3D de avance automático con código, gráficos y audio propios, inspirado en las mecánicas generales de Polybius (2017). Proyecto independiente sin afiliación con Llamasoft.

## Jugar

https://ivan7800.github.io/Hypersignal/ (requiere activar GitHub Pages).

Abrir `JUGAR.html` directamente o ejecutar `start-windows.bat` / `start-linux.sh` con Python 3.

- 50 niveles, 8 familias geométricas, 30 enemigos, 12 potenciadores y 25 temas procedurales.
- Flechas o A/D para pilotar, espacio para disparar, W/arriba para saltar, P/Escape para pausa. Mando: stick, A/RT, B y Start. Táctil: arrastrar y botón de salto.
- R10 añade tres modos y récords independientes. GPU física, mando y PWA publicada pendientes de aceptación.

## Desarrollo

`main` es la rama de referencia. Mantener el código modular, la edición autónoma y las rutas relativas para Pages. Modos: Normal (selección desbloqueada), Pure (50 sectores desde el primero, puntuación y escudos acumulados), Endurance (tres escudos, sin recuperación). Los modos continuos no se guardan al cerrar el navegador; el progreso de Normal y estadísticas sí. Próxima fase: multiplataforma y PWA.
