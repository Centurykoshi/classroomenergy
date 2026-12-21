# Classroom Energy Saver

**[Open the read-only Classroom Energy demo](https://classroom-energy-demo.vercel.app/)**

A dashboard and ESP8266 sketch for tracking classroom lights. The dashboard groups rooms by light status, shows recent activity, and lets an operator apply a manual override on a configured installation.

## Try it without hardware

Start the local web app and open [the read-only demo](http://localhost:3000/demo). It does not require a sign-in, database, ESP8266, or sensor. Both rooms are fictional and the controls only filter the local examples.

![Local read-only demo with markers for the summary, Locked filter, and an example classroom card.](docs/images/dashboard-demo.jpg)

1. **Read the summary.** See how many example rooms have lights on or off, and whether any manual locks are active.
2. **Filter the rooms.** Select **Locked** to see only the example with an active manual-off lock. **All** restores both rooms.
3. **Read a room’s state.** The Reading Room example is off and locked. The demo intentionally omits device commands and real activity history.

This is a local Chromium screenshot of the demo, not an image of a live classroom or device.

## Run locally

Use Node.js 20.9 or newer and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For the signed-in dashboard, configure a **separate development PostgreSQL database**, then run `npx prisma migrate deploy`. Use a local `.env` with `DATABASE_URL`, `BETTER_AUTH_URL=http://localhost:3000` and a locally generated `BETTER_AUTH_SECRET`. Do not commit credentials or point local tests at an existing installation.

## Publish the public demo only

On Vercel, select the **`demo-site`** Root Directory. Turn off **Include files outside the Root Directory in the Build Step**. The checked-in [Vercel config](demo-site/vercel.json) selects the Other preset, skips install and build, and serves only `demo-site/public`. Do not set any database, authentication, or device environment variables.

Do **not** deploy the repository root as this public demo. The root contains the real dashboard and integration routes; none of them belong in this static project.

You can verify the public artifact locally without Node.js:

```sh
python -m http.server 8080 --bind 127.0.0.1 --directory demo-site/public
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080). Its example rooms and filters are independent of the Next.js app. The private dashboard and API paths are not part of the hosted artifact.

## Hardware guides

- [ESP8266 setup](ESP8266_SETUP_GUIDE.md) for the device and dashboard connection.
- [Motion sensor setup](MOTION_SENSOR_GUIDE.md) for the occupancy-driven behavior and sensor test.
- [Manual override](MANUAL_OVERRIDE_GUIDE.md) for operator commands and override behavior.

The demo does not use these device interfaces.
