import { Hono } from "hono";
import type { Env } from './core-utils';
import { TowRequestEntity } from "./entities";
import { ok, bad, notFound } from './core-utils';
import type { TowStatus, Driver } from "@shared/types";
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  // CREATE REQUEST
  app.post('/api/requests', async (c) => {
    const body = await c.req.json();
    if (!body.pickup || !body.dropoff) return bad(c, 'Pickup and dropoff required');
    const request = await TowRequestEntity.create(c.env, {
      ...body,
      id: crypto.randomUUID(),
      status: 'searching',
      createdAt: Date.now()
    });
    return ok(c, request);
  });
  // LIST REQUESTS (for drivers)
  app.get('/api/requests', async (c) => {
    const list = await TowRequestEntity.list(c.env, null, 50);
    // Filter for active ones in a real app, here we return all for demo
    return ok(c, list);
  });
  // GET SPECIFIC REQUEST (for polling)
  app.get('/api/requests/:id', async (c) => {
    const entity = new TowRequestEntity(c.env, c.req.param('id'));
    if (!await entity.exists()) return notFound(c);
    return ok(c, await entity.getState());
  });
  // ACCEPT REQUEST (Driver)
  app.post('/api/requests/:id/accept', async (c) => {
    const id = c.req.param('id');
    const driver = await c.req.json() as Driver;
    const entity = new TowRequestEntity(c.env, id);
    if (!await entity.exists()) return notFound(c);
    const updated = await entity.accept(driver);
    return ok(c, updated);
  });
  // UPDATE STATUS
  app.post('/api/requests/:id/status', async (c) => {
    const { status } = await c.req.json() as { status: TowStatus };
    const entity = new TowRequestEntity(c.env, c.req.param('id'));
    if (!await entity.exists()) return notFound(c);
    const updated = await entity.updateStatus(status);
    return ok(c, updated);
  });
}