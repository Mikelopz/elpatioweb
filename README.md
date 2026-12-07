# El Patio — Sitio Web Oficial

Sitio institucional y comercial de **El Patio**, gimnasio familiar al aire libre ubicado en Rawson, San Juan, Argentina.

## Tecnologías

- React + TypeScript + Vite
- Tailwind CSS v4
- Motion (con respeto automático por `prefers-reduced-motion`)
- Lucide React

## Ejecución local

```bash
npm install
npm run dev
```

La aplicación quedará disponible en `http://localhost:3000`.

## Despliegue en Netlify

El proyecto incluye `netlify.toml` listo para producción:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Podés conectar el repositorio directamente desde Netlify o publicar la carpeta `dist/` generada tras ejecutar `npm run build`.
