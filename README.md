# Alfarería Hispano Venezolana C.A — Landing page

Landing moderna, animada y responsive para **Alfarería Hispano Venezolana C.A**, fábrica de materiales de arcilla (Los Guayos, Carabobo, Venezuela).

Sin frameworks ni dependencias de build. **HTML + CSS + JS vanilla.** Funciona abriendo `index.html`, sirviéndolo con cualquier servidor estático o desplegándolo en cualquier hosting (GitHub Pages, Netlify, Vercel, etc.).

## Archivos

```
index.html      → estructura y contenido (español)
styles.css      → diseño, paleta terracota/arena, animaciones, responsive, prefers-reduced-motion
script.js       → animaciones e interacciones (sin dependencias)
assets/img/     → fotos de la propia cuenta pública de Instagram (@alfareriahispano) + perfil
README.md       → este archivo
```

## Verlo en local

```bash
# Opción A: cualquier servidor estático
python3 -m http.server 8000
# → http://localhost:8000

# Opción B: abrir el archivo directamente
#   open index.html   (las animaciones funcionan igual; algunas rutas requieren servidor)
```

## Secciones

1. **Hero** — **título con el nombre de la fábrica** (Alfarería Hispano Venezolana C.A) por palabras, subtítulo, fondo animado, varias tarjetas/imágenes flotantes (también en móvil), CTAs.
2. **Marquee** — tira de productos en movimiento.
3. **Stats** — contadores animados.
4. **Nosotros** — 60 años, fábrica de arcilla, Los Guayos.
5. **Productos** — Tejas, Bloques, Trincotes, Piñatas, Tablones, Materiales de construcción.
6. **Por qué elegirnos**.
7. **Galería** — fotos reales de la cuenta.
8. **CTA + formulario** — el formulario arma un mensaje y lo abre en **WhatsApp** (no necesita backend).
9. **Contacto** — WhatsApp, Instagram, ubicación.
10. **Footer**.

## Animaciones

- Reveal al hacer scroll (`IntersectionObserver`) con stagger.
- Entrada del hero por palabras + fondo con blobs flotantes + parallax sutil.
- Tarjetas flotantes, hover lift, zoom de imagen, sweep.
- Marquee infinito, contadores, barra de progreso de scroll, nav activa, ripple, toast, volver arriba.
- Respeta `prefers-reduced-motion` y funciona sin JS (`<noscript>`).

**En móvil** se muestran **varias imágenes** (no solo una), igual que en pantalla grande; galería en varias columnas.

## Verificación

Renderizado y probado con **Playwright + Chromium** headless (escritorio 1366×768 y móvil 390×844): sin errores de consola/JS, sin requests fallidos, **39/39** elementos `reveal` aparecen, contadores animados, menú móvil, sin desbordamiento horizontal. `node --check` en `script.js`.

## Datos reales usados (tomados de la cuenta pública de Instagram)

- **Nombre:** Alfareria Hispano Venezolana C.A · **@alfareriahispano**
- **Bio:** “60 años de experiencia · Fábrica de Materiales de Arcilla · Encuentra tejas, bloques, trincotes, piñatas, tabelones · Los Guayos, Carabobo”
- **WhatsApp:** +58 424 409 2470 (local 0424-409.24.70) · `https://wa.me/584244092470`
- **Instagram:** https://www.instagram.com/alfareriahispano/
- **Frases de marca:** “Todo gran proyecto comienza con una base sólida.” · “Calidad que se siente, solidez que se ve.” · “¡Escríbenos hoy mismo!”
- En publicaciones también aparecen **rejas** y **materiales de construcción**.

## Antes de publicar (recomendado)

- **Verificar datos de contacto:** WhatsApp/teléfono, ubicación exacta (dirección en Los Guayos), horarios. Añadir email si lo hay.
- **Confirmar detalles de producto:** medidas exactas, variantes, material de cada pieza (especialmente *trincotes* y *piñatas*, y si “tablones”/“tabelones” son de arcilla, concreto o madera), disponibilidad, precios, condiciones de entrega/pago.
- **Revisar imágenes:** las fotos se descargaron de la cuenta pública de la empresa. Confirmar que están autorizadas para su uso en la web y reemplazar por fotos propias/alta resolución. Los textos `alt` son genéricos; ajustar al contenido real de cada foto.
- **Canonical / dominio:** añadir `<link rel="canonical" href="https://tu-dominio.com/">` con tu dominio final y `og:image`.
- **Formulario:** actualmente abre WhatsApp con el mensaje prellenado. Si prefieres envío automático, conectar a un backend (Formspree, etc.).
- **Legal:** añadir Política de privacidad y Términos si recopilas datos; incluir RIF de la empresa (C.A.) si se requiere.
- **Aviso:** contenido no verificado por una persona de la empresa; revisar antes de producción.
