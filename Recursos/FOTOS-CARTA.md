# Fotos de la carta del local

La sección **Almuerzos y carta del local** ya espera estas 9 fotos. Mientras no estén,
el sitio muestra una foto parecida del local (marcada "Referencial") o la inicial del plato.

## Cómo agregarlas (3 pasos)

1. Guarda cada foto en la carpeta `Recursos/` con **el nombre exacto** de la tabla
   (sirve `.png`, `.jpg` o `.webp`).
2. En la terminal, dentro del proyecto: `npm run images`
3. Publica: `npm run deploy`

Las fotos aparecen solas en el sitio, sin tocar código.

| Plato en la carta                    | Nombre del archivo           |
| ------------------------------------ | ---------------------------- |
| Almuerzo casero                      | `CartaAlmuerzoCasero.png`    |
| Otros almuerzos                      | `CartaOtrosAlmuerzos.png`    |
| Empanadas fritas                     | `CartaEmpanadasFritas.png`   |
| Papas Delici Anlly                   | `CartaPapasDelici.png`       |
| Gohan e hipocalóricos                | `CartaGohan.png`             |
| Sándwich y completos                 | `CartaSandwichCompletos.png` |
| Mote con huesillo                    | `CartaMoteHuesillo.png`      |
| Café de máquina + trozo de queque    | `CartaCafeQueque.png`        |
| Pan de pascua casero                 | `CartaPanDePascua.png`       |

## Lo mejor: fotos reales del local

Una foto con el celular del plato real vende más que cualquier imagen generada.
Consejos rápidos: luz de ventana de lado (sin flash), plato blanco, fondo despejado,
cámara un poco en diagonal (como cuando uno mira el plato sentado), formato cuadrado.

Si la foto es del plato real, en `src/lib/menu.ts` cambia `fotoReferencial: true`
por `fotoReferencial: false` en ese plato y desaparece la etiqueta "Referencial".

## Si prefieres generarlas con IA

Sirven herramientas gratuitas como ChatGPT, Gemini o Microsoft Designer (Bing Image Creator).
Pega **el estilo común** y después el texto de cada plato, en un mismo mensaje.
Pide una imagen a la vez y descarta las que se vean falsas (manos raras, comida "plástica", textos).

Las imágenes generadas no son del plato real, así que deja `fotoReferencial: true`
para que el sitio siga mostrando la etiqueta "Referencial".

### Estilo común (pegar siempre primero)

> Fotografía gastronómica realista, tomada con cámara profesional, de comida casera chilena
> servida en un local de barrio. Plato blanco sencillo sobre mesa de madera clara, luz natural
> suave de ventana desde un costado, fondo crema desenfocado, ángulo de 45 grados, formato
> cuadrado 1:1. Colores naturales y apetitosos, porciones generosas y caseras, sin decoración
> exagerada. Sin texto, sin logos, sin personas, sin manos. No ilustración, no dibujo, no 3D.

### Texto de cada plato

**CartaAlmuerzoCasero.png**
> Plato de almuerzo casero chileno: pechuga de pollo a la plancha dorada con arroz graneado
> blanco, al lado un pocillo pequeño con ensalada chilena de tomate y cebolla, y un postre
> casero en copa pequeña al fondo.

**CartaOtrosAlmuerzos.png**
> Porción de pastel de choclo chileno recién salido del horno en greda (paila de barro),
> superficie dorada con azúcar caramelizada, junto a un pocillo de ensalada de lechuga.

**CartaEmpanadasFritas.png**
> Tres empanadas fritas chilenas doradas y crujientes con burbujas en la masa, una abierta
> mostrando queso derretido, sobre papel blanco en un canasto pequeño.

**CartaPapasDelici.png**
> Fuente grande de papas fritas caseras cubiertas con tres agregados: carne mechada,
> queso derretido y huevo frito, estilo chorrillana chilena, abundante y para compartir.

**CartaGohan.png**
> Bowl tipo gohan: base de arroz blanco con salmón en cubos, palta, pepino, edamame,
> zanahoria rallada y semillas de sésamo, presentado ordenado y fresco, bowl blanco.

**CartaSandwichCompletos.png**
> Un completo italiano chileno (vienesa con palta, tomate y mayonesa en pan de completo)
> junto a un sándwich de lomito con palta y tomate en pan frica.

**CartaMoteHuesillo.png**
> Vaso alto de vidrio con mote con huesillo chileno: jugo ámbar, dos huesillos (duraznos
> deshidratados) y mote de trigo en el fondo, con cuchara larga, gotas de frío en el vaso.

**CartaCafeQueque.png**
> Taza de café con leche de máquina con espuma, en taza blanca con platillo, junto a un
> trozo de queque casero de vainilla con chips de chocolate en un plato pequeño.

**CartaPanDePascua.png**
> Pan de pascua chileno casero entero y una tajada cortada mostrando frutas confitadas,
> nueces y pasas, sobre tabla de madera, ambiente navideño muy sutil.

## ¿Quieres cambiar el plato de la foto?

En `src/lib/menu.ts`, cada plato tiene `foto: "carta-…"`. El nombre del archivo
`CartaPapasDelici.png` se convierte solo en `carta-papas-delici`. Si agregas un plato nuevo,
ponle una foto `CartaNombreDelPlato.png` y en el plato `foto: "carta-nombre-del-plato"`.
