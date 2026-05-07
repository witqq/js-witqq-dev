# JS/TS Interview Tutorial

Учебник для подготовки к собеседованию на senior / tech-lead по JavaScript и TypeScript.

🌐 **Live:** https://js.witqq.dev/

- 110 статей в 10 разделах (A. JS Core … J. Interview Patterns)
- Astro 5 + Starlight 0.36 + MDX
- Поиск (Pagefind), mobile-friendly, тёмная тема

## Локальный запуск

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # ./dist
npm run preview
```

## Деплой

Контейнер за Traefik на witqq:

```bash
infra-tools auto -s witqq --config .deploy-config.json
```
