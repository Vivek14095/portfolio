# Vivek Kumar — Portfolio

Live: https://vivek14095.github.io/portfolio/

The root contains the production build for the existing GitHub Pages branch deployment. The editable React/Vite source is in `app/`.

## Local development
```sh
cd app
npm ci
npm run dev
```

## Automatic deployment
In repository Settings → Pages, choose GitHub Actions as the source. The included workflow builds `app/` and publishes it on pushes to main. No manual build is required after switching.

The original portfolio remains in Git history.
