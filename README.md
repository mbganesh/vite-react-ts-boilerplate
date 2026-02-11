# React Vite Starter

A production-ready boilerplate for building modern React applications.

## Technologies

- **[Vite](https://vitejs.dev/)** - Next Generation Frontend Tooling
- **[React](https://react.dev/)** - The library for web and native user interfaces
- **[TypeScript](https://www.typescriptlang.org/)** - Typed JavaScript at Any Scale
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Rapidly build modern websites without ever leaving your HTML
- **[Redux Toolkit](https://redux-toolkit.js.org/)** - The official, opinionated, batteries-included toolset for efficient Redux development
- **[React Icons](https://react-icons.github.io/react-icons/)** - Include popular icons in your React projects easily

## Using this Boilerplate for a New Project

To use this repository as a starting point for a new project, follow these steps:

1.  **Clone the boilerplate:**

    ```bash
    git clone <repository-url> <new-project-name>
    cd <new-project-name>
    ```

2.  **Remove the existing git history (optional):**

    ```bash
    rm -rf .git
    git init
    ```

3.  **Update Project Metadata:**

    Follow these steps to customize the boilerplate for your project:
    - **Update `package.json`**:
      - `name`: Replace `"react-vite-redux-tailwind-starter"` with your project's name (kebab-case).
      - `version`: Set to `"0.1.0"` or `"1.0.0"`.
      - `description`: Provide a brief description of your project.
      - `author`: (Optional) Add your name or organization.

    - **Update `index.html`**:
      - Update the `<title>` tag from `"React Vite Starter"` to your project's display name.
      - (Optional) Update the favicon link if you have a custom icon.

    - **Update `public/` assets**:
      - Replace `vite.svg` with your project's logo if desired.

4.  **Install dependencies:**

    ```bash
    yarn
    ```

5.  **Start coding!**

    ```bash
    yarn dev
    ```

## Getting Started

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/mbganesh/vite-react-ts-boilerplate.git
    cd vite-react-ts-boilerplate
    ```

2.  **Install dependencies:**

    ```bash
    yarn
    ```

3.  **Start the development server:**

    ```bash
    yarn dev
    ```

4.  **Build for production:**

    ```bash
    yarn build
    ```

## Features

- **Store Configuration**: Pre-configured Redux store with typed hooks (`useAppDispatch`, `useAppSelector`).
- **Tailwind Setup**: Optimized Tailwind CSS v4 configuration with PostCSS.
- **Example Component**: Includes a counter example demonstrating Redux state management and Tailwind styling.
