# Validar TypeScript

Se necesita Node.js y npm. Desde la raíz del repositorio, ejecuta:

```bash
npx --yes --package typescript tsc --noEmit --strict --target ES2020 --module NodeNext --moduleResolution NodeNext src/types/models.ts src/utils/collections.ts src/utils/search.ts src/utils/transformations.ts src/utils/validations.ts
```

El comando descarga TypeScript si no está disponible y comprueba los tipos sin generar archivos. Para ejecutarlo por primera vez se necesita conexión a internet.

Los archivos de `utils/` exportan funciones; no son programas independientes y no producen salida por sí solos.
