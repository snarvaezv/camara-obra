# Tres Bandas

App web (PWA) para saber cómo jugar una carambola a tres bandas. Ubicas las tres bolas en la mesa (vista desde arriba) y la app te muestra el recorrido, igual que en las transmisiones:

- a qué diamante apuntar (línea de tiro),
- qué grosor tomar de la primera bola y por qué lado,
- qué efecto usar (lateral en rayas y altura del taco),
- con qué fuerza,
- en qué diamante pega en cada banda,
- y qué tanto margen de error tiene el tiro (fácil, media, difícil).

Da hasta 6 opciones ordenadas de la más fácil a la más difícil, incluidas las de banda primero.

Uso: abrir https://snarvaezv.github.io/camara-obra/billar/ en Safari del iPhone → Compartir → Agregar a inicio.

## Cómo calcula
Prueba 1.800 direcciones de tiro con 7 efectos laterales y 4 alturas, simula los rebotes en las bandas y se queda con los tiros en que la bola toca tres bandas antes de la segunda bola. Entre más direcciones seguidas sirvan para el mismo recorrido, más fácil es el tiro.

Los rebotes y el efecto usan un modelo simplificado (valores **estimados**). Con el selector *Mesa* (lenta, normal, rápida) se ajusta qué tanto abren las bandas.

No usa librerías externas ni internet: funciona sin señal después de abrirla una vez.
