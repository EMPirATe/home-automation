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
