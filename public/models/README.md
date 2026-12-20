# 3D Models Directory

Drop compressed `.glb` assets into this folder to automatically replace the procedural 3D placeholder shapes in `src/three/Workspace.jsx`:

- `desk.glb`
- `computer.glb` (links to About)
- `laptop.glb` (links to Projects)
- `books.glb` (links to Experience)
- `envelope.glb` (links to Contact)

## Compression Tips (target < 5 MB total)

Using `gltf-transform`:

```bash
npx @gltf-transform/cli optimize input.glb output.glb --compress draco --texture-compress webp
```

Or using `gltfjsx`:

```bash
npx gltfjsx desk.glb --transform
```

When a `.glb` file is missing, `src/three/Workspace.jsx` automatically renders a styled procedural 3D placeholder so the portfolio never crashes.
