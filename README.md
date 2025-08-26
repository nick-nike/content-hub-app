# amt-web

## Docs

- [Biz Requirements - Figma](https://www.figma.com/board/PDCkkavjqjRRNlnIUkBtLL/GC-Content-Hub-Biz-Requirement-Map)

- [GC MarTech AMT Enhancement - Confluence Page](https://confluence.nike.com/spaces/GCENG/pages/1276583452/GC+MarTech+AMT+Enhancement)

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
