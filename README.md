# Home automation

## Raspberry Pi 5 touchscreen

Open dashboard/preview.html in a browser. The six example devices are simulated and reset on reload. The card uses the browser clock and adjusts its columns to the available width.

### Connect Home Assistant

1. Use an existing Home Assistant instance reachable from the Pi. This setup assumes the Pi runs a desktop browser. Home Assistant can run on another machine.
2. Copy dashboard/home-panel.js into www/home-panel.js in the Home Assistant configuration directory. If you created www, restart Home Assistant.
3. Enable advanced mode in your profile. Under Settings → Dashboards → Resources (check the overflow menu), add /local/home-panel.js?v=1 as a JavaScript module. Increase the version after changing the file.
4. Make a **new** dashboard. In its raw configuration editor paste dashboard/example.yaml, replacing every sample entity with a real ID from Developer Tools → States. Include only lights, fans and switches suitable for one-tap operation. Save and reload.
5. Sign in on the Pi with a dedicated non-admin account. Open the new dashboard in Chromium, bookmark it and use full screen. Verify one light and check that changes from another client also appear.

The card uses the signed-in Home Assistant session. Keep secrets out of www and Git. For local edits copy example.yaml to dashboard/panel.local.yaml. Missing entities stay disabled.

[Custom cards](https://contributors.home-assistant.io/frontend/custom-ui/card/) · [Resources](https://developers.home-assistant.io/docs/frontend/custom-ui/registering-resources/)

## Maintaining this project

Keep additional automation projects in sibling directories. Run node --test dashboard/panel.test.cjs after changes. Review git status and git diff, stage the relevant files, commit and push to GitHub. Only pushed commits are backed up there. Keep separate Home Assistant backups for live settings, credentials and device data.

## React dashboard scaffold

From the repository root, run the following with Docker Desktop running.

```text
docker compose up --build
```

Open `http://localhost:4173/`. Docker runs the Vite development server and keeps dependencies inside a named volume.

Run the checks in a disposable container with `docker build --target build .`. The image runs TypeScript checks and both production builds during its build stage.

To load a private sibling configuration, set `PRIVATE_CONFIG_DIR` to its config directory and `DASHBOARD_CONFIG` to `/private-config/dashboard.yaml` before starting Compose.

```powershell
$env:PRIVATE_CONFIG_DIR = '../home-automation-private/config'
$env:DASHBOARD_CONFIG = '/private-config/dashboard.yaml'
$env:VITE_LIVE_HOME_ASSISTANT = '1'
docker compose --env-file .env.local up --build
```

The production image is built with `docker build --target production -t home-automation-dashboard .` and serves the preview bundle through nginx on port 80.

### Local Home Assistant discovery

Create a dedicated non-admin Home Assistant user for development, create a long-lived access token from that user’s profile, and save the values in an untracked `.env.local` file based on `.env.example`.

```powershell
Copy-Item .env.example .env.local
notepad .env.local
npm run ha:discover
```

Discovery only reads `/api/states` and prints candidate lights, fans and switches. It does not call device services. Keep the token local and revoke it from Home Assistant when it is no longer needed.

The preview uses simulated controls and loads `configs/example/dashboard.yaml` by default. To preview a private configuration, start the dev server with this PowerShell setting.

```powershell
$env:DASHBOARD_CONFIG = '../home-automation-private/config/dashboard.yaml'
npm run dev
```

The development server binds to localhost. The public production preview always builds from the committed example. Remove the environment variable with `Remove-Item Env:DASHBOARD_CONFIG` to return the dev preview to the example.

### Home Assistant deployment

The custom-card build writes `dist/card/home-dashboard.js`. After approval under the live integration plan, copy it into Home Assistant's `www/` directory and register `/local/home-dashboard.js?v=1` as a JavaScript module. In a dedicated dashboard, create a manual card with `type: custom:home-dashboard`. Paste the contents of your validated YAML underneath a `dashboard:` key with two extra spaces of indentation. The card receives entity state and issues actions through the Home Assistant session. On the Pi, open that dashboard in Chromium.

Pin the public source version in private deployment notes and retain the previous resource and card configuration for rollback. Keep personal configuration and future model assets in the private sibling checkout. See the [architecture overview](docs/architecture/README.md).
