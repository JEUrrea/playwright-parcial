# Parcial de QA: Toolshop con Playwright

Pruebas automatizadas de la HU-07 (encontrar productos y gestionar el carrito) sobre https://practicesoftwaretesting.com.

## Ejecutar

```bash
npm ci
npx playwright install chromium
npx playwright test
npx playwright show-report
```

Para ver el trace guardado de una ejecución:

```bash
npx playwright show-trace trace.zip
```

## Estructura

| Ruta | Contenido |
| --- | --- |
| `pages/` | Clases de página: selectores y acciones |
| `fixtures/` | Usuario nuevo por test e inicio de sesión automático |
| `tests/` | Casos CP-04 y CP-07 |
| `bloque2.md` | Preguntas al Product Owner, casos de prueba y reportes de errores |
| `evidencias/` | Capturas de los errores reportados |
| `trace.zip` | Trace de una ejecución de CP-04 |
