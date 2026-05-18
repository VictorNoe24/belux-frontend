# Belux Frontend

Frontend en `Next.js 16` con `React 19`, `TypeScript`, `Tailwind CSS v4` y `Axios`.

## Requisitos

- `Node.js` 20 o superior
- `npm` o `pnpm`

## Instalacion

```bash
npm install
```

Si prefieres `pnpm`:

```bash
pnpm install
```

## Variables de entorno

Crea un archivo `.env.local` con la URL base de la API:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Esta variable es usada por:

- `src/lib/api/public-api.ts`
- `src/lib/api/private-api.ts`

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Desarrollo

Inicia el servidor local:

```bash
npm run dev
```

La aplicacion quedara disponible en `http://localhost:3000`.

## Estructura base

```text
app/
  layout.tsx
  page.tsx
  globals.css
src/
  lib/
    api/
      public-api.ts
      private-api.ts
    utils.ts
public/
```

## API clients

- `publicApi`: instancia de Axios para endpoints publicos.
- `privateApi`: instancia de Axios que agrega el header `Authorization` usando el token guardado como `accessToken` en `localStorage`.

## Estado actual

En este momento el proyecto sigue bastante cercano al scaffold inicial de Next.js, pero ya incluye la base para integrar llamadas HTTP centralizadas desde `src/lib/api`.

## Verificacion

Para validar que todo este bien:

```bash
npm run lint
```
