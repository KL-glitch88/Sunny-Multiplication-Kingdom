# First Gemini task — guardian artwork and hatching

Work from the latest main on a new branch named gemini/guardian-art. Keep this a standalone static game. Read README.md and preview the existing game first.

1. Refine the three original guardian scenes in art.js. Keep the scene(t) interface returning SVG markup at a 300 × 210 viewBox. Allow several instances on one page without conflicting IDs. Keep faces in the centre for narrow crops.
2. Give Twin Bunny a carrot satchel and clover meadow, Starry a tide pool and shell crown, and Decabot a glowing battery pack and rooftop garden. Aim for painterly picture-book depth with clear silhouettes.
3. Add an original egg and hatchling for each world. Export a hatchArt(table, stage) helper from art.js as a global function returning inline SVG. Demonstrate egg, hatchling, dragon and gold variants on a separate preview page. Leave integration with scoring to the next gameplay pass.
4. Use gentle idle movement and honour prefers-reduced-motion. Keep all assets local and original. No external scripts, fonts, telemetry, accounts or audio.
5. Test at 360 by 780, 768 by 1024 and desktop. Check touch controls and show a before/after preview. Keep game.js, ink.js and save data unchanged.

Commit to the feature branch, push and return the commit SHA and changed files for review. Leave main and deployment untouched.
