# amt-web

React Project Template - A modern web application built with React, TypeScript, and Vite.

## Usage

```sh
pnpm install
```

## Development & Build

dev:

```sh
pnpm dev
```

build:

```sh
pnpm build
```

## shadcn-ui

https://ui.shadcn.com/

## Tailwind Support

Here some additional (optional) steps to enable classes autocompletion using `cn` with Tailwind CSS.

<details>
<summary>
  Visual Studio Code
</summary>

1. [Install the "Tailwind CSS IntelliSense" Visual Studio Code extension](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

2. Add the following to your [`settings.json`](https://code.visualstudio.com/docs/getstarted/settings):

  ```json
   {
    "tailwindCSS.experimental.classRegex": [
      ["cn\\(([^)]*)\\)", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
    ]
   }
  ```
</details>
