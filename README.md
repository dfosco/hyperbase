# Design Notebook

This notebook brings Loopline Signup, Silo Dashboard, a review canvas, and a reference website together in one folder.

## Work locally

With Node.js 22.12+ (or Node.js 24 LTS), run these commands from the repository root:

```sh
npm ci
npm run dev
```

Open the address printed in the terminal. Edit the documents, canvases, and prototypes in `notebook/design/` and `notebook/research/`.

## Build a static site

```sh
npm run build
```

Serve the contents of `backstage/dist/` from any static host that serves directory index files. To serve the notebook under a path such as `/my-notebook/`, build with that base and mount the output there:

```sh
npm run build -- --base /my-notebook/
```

GitHub Actions runs the build on push and saves the output as the **notebook-site** artifact. Download and unzip that artifact to host it.

The Lowland screenshot is from the [Tiny Canvas example](https://github.com/dfosco/tiny-canvas/tree/7b933d3a0b99234b2f9b650547dd0e82d0d019f6/demo).
