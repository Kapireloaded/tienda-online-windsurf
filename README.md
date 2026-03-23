# Tienda Online

Una tienda online completa construida con Next.js 14, TypeScript, Tailwind CSS y más.

## Tecnologías

- **Framework**: Next.js 14 con TypeScript (App Router)
- **Estilos**: Tailwind CSS
- **Componentes**: shadcn/ui
- **Base de Datos**: PostgreSQL con Prisma ORM
- **Autenticación**: NextAuth.js
- **Pagos**: Stripe API

## Configuración Inicial

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```
Edita el archivo `.env` con tus credenciales.

3. Configurar base de datos:
```bash
npx prisma db push
```

4. Iniciar servidor de desarrollo:
```bash
npm run dev
```

## Scripts Disponibles

- `npm run dev` - Iniciar servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run start` - Iniciar servidor de producción
- `npm run lint` - Ejecutar ESLint
- `npm run db:push` - Sincronizar esquema de base de datos
- `npm run db:studio` - Abrir Prisma Studio
- `npm run db:seed` - Poblar base de datos con datos de ejemplo

## Estructura del Proyecto

```
tienda-online/
├── app/                    # App Router
│   ├── (auth)/            # Rutas de autenticación
│   ├── (shop)/            # Rutas de tienda
│   ├── admin/             # Panel de administración
│   ├── api/               # API Routes
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                # Componentes reutilizables
│   ├── layout/            # Header, Footer, Navigation
│   ├── products/          # Componentes de productos
│   ├── cart/              # Carrito de compras
│   └── auth/              # Formularios de autenticación
├── lib/
│   ├── prisma.ts          # Cliente Prisma
│   ├── auth.ts            # Configuración NextAuth
│   ├── stripe.ts          # Configuración Stripe
│   ├── utils.ts           # Utilidades
│   └── validations/       # Schemas Zod
├── prisma/
│   └── schema.prisma
└── public/
    └── images/
```

## Colores de Marca

- **Turquesa**: #00CED1 (Color primario)
- **Azul**: #1E40AF (Color secundario)
- **Blanco**: #FFFFFF (Color base)

## Próximos Pasos

1. Configurar la base de datos PostgreSQL
2. Configurar NextAuth.js con proveedores OAuth
3. Configurar Stripe para procesamiento de pagos
4. Implementar componentes UI con shadcn/ui
5. Desarrollar las funcionalidades principales

## Despliegue

Este proyecto está configurado para desplegarse en Vercel con soporte full-stack.
