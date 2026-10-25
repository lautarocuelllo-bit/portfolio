# Portfolio de Lautaro Cuello

Mi portfolio personal como desarrollador frontend: productos propios, proyectos para clientes, stack y contacto.

**Sitio:** [lautarocuello.genesiscodestudio.com](https://lautarocuello.genesiscodestudio.com/)

## Stack

- **React 19** + **TypeScript**
- **Vite** para desarrollo y build
- **Tailwind CSS v4**, con tokens de color en variables CSS y modo claro y oscuro
- **Motion** para las animaciones de entrada (respetan "reducir movimiento")
- **Phosphor Icons** y la tipografía **Geist**, servida desde el propio sitio

## Cómo está hecho

- Una sola página, sin router. Cada sección es un componente en `src/components/`.
- El contenido (proyectos, stack, links) está en `src/data.ts`, separado de la interfaz.
- El tema sigue la preferencia del sistema y se puede cambiar a mano. Un script en `index.html` lo aplica antes de pintar para evitar el parpadeo.
- Las capturas están en `public/proyectos/` en dos tamaños (720 y 1200 px) y el navegador elige con `srcset`.
- Responsive desde 360 px, sin scroll horizontal.

## Correrlo en local

```bash
npm install
npm run dev
```

Otros scripts:

- `npm run build`: chequea tipos y genera el build en `dist/`
- `npm run lint`: corre oxlint
- `npm run preview`: sirve el build

## Deploy

Publicado en Vercel en [lautarocuello.genesiscodestudio.com](https://lautarocuello.genesiscodestudio.com/). No necesita configuración extra: build `npm run build`, carpeta `dist`.

## Sobre el contenido

El código de este repo se puede leer y usar como referencia. Los textos, las capturas y los proyectos que aparecen son de sus respectivos dueños: Genesis Stock, Pronto y My Gym Progress son productos privados, y los sitios de clientes pertenecen a cada cliente.
