# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# 🎬 MovieExplorer - Frontend

¡Bienvenido a **MovieExplorer**! Esta es la interfaz de usuario de nuestra plataforma de reseñas y catálogo de cine, construida con **React**.

## 🚀 Características principales
- **Catálogo Dinámico**: Visualización de películas en cuadrícula de 3x3.
- **Sistema de Reseñas**: Los usuarios pueden leer, publicar, editar y borrar sus opiniones.
- **Favoritos**: Guarda tus películas preferidas en una lista personalizada.
- **Panel de Administración**: Gestión completa de películas y categorías para admins.
- **Diseño Responsivo**: Adaptado para móviles y escritorio siguiendo el wireframe original.

## 🛠️ Tecnologías utilizadas
- **React.js** (Vite/CRA)
- **React Router Dom** (Navegación)
- **CSS3** (Diseño personalizado y Grid/Flexbox)
- **Fetch API** (Consumo de servicios REST)

## 📦 Instalación y Configuración

Sigue estos pasos para ejecutar el proyecto localmente:

1. **Clona el repositorio**
   ```bash
   git clone https://github.com

2. **Instala las dependencias**
cd movie-explorer-frontend
npm install

3. **Inicia el proyecto**
npm run dev
