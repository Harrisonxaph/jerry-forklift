# Jerry Forklift

Drive a forklift as a Jack Russell and deliver three pallets in a 3D warehouse.

## Play on a phone

Serve the `game/` directory as a static site. Open it in a WebGL 2 browser. Portrait and landscape both work.

Hold Drive or Rev with your right thumb and steer with your left. Approach straight with the forks low. When the pallet engages, hold Lift briefly. Slow down before turning or braking. Stop inside the green bay and lower the load. Tilt + raises the fork tips.

Keyboard controls are W/S for travel, A/D for steering, Q/E for lower/lift, Z/X for tilt and Space for the brake. P pauses and R restarts.

## Development

Use Node 22 or later. Run `npm ci`, then `npm run build` to bundle src.js into game/bundle.js. Run `npm test` to simulate all three deliveries. For a local preview run `python3 -m http.server 3000 -d game`.

The game uses Three.js and Barlow fonts. License files are included in the game directory.
