const http = require('http');
const PORT = process.env.PORT || 4501;

const ORDERS_IDS_KEY = 'orders:__ids';

async function seedIfEmpty() {
  const ids = await pm.state.get(ORDERS_IDS_KEY);
  if (ids && ids.length > 0) return;
  const seed = [
    { id: 'ord-001', customerId: 'usr-001', status: 'shipped', total: 49.99, currency: 'USD' },
    { id: 'ord-002', customerId: 'usr-002', status: 'pending', total: 99.50, currency: 'USD' },
    { id: 'ord-003', customerId: 'usr-001', status: 'processing', total: 149.00, currency: 'EUR' }
  ];
  for (const order of seed) {
    await pm.state.set('orders:' + order.id, order);
  }
  await pm.state.set(ORDERS_IDS_KEY, seed.map(o => o.id));
}

function readBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try { resolve(JSON.parse(body)); } catch (e) { resolve({}); }
    });
  });
}

function genId() {
  return 'ord-' + Math.random().toString(16).slice(2, 10);
}

const server = http.createServer(async (req, res) => {
  await seedIfEmpty();

  const { method, url } = req;
  const idMatch = url.match(/^\/orders\/([^/?]+)$/);
  const orderId = idMatch ? idMatch[1] : null;

  res.setHeader('Content-Type', 'application/json');

  // @endpoint GET /orders
  if (method === 'GET' && url === '/orders') {
    const ids = (await pm.state.get(ORDERS_IDS_KEY)) || [];
    const orders = [];
    for (const id of ids) {
      const o = await pm.state.get('orders:' + id);
      if (o) orders.push(o);
    }
    res.writeHead(200);
    res.end(JSON.stringify({ data: orders, count: orders.length }));
    return;
  }

  // @endpoint POST /orders
  if (method === 'POST' && url === '/orders') {
    const body = await readBody(req);
    const newOrder = {
      id: genId(),
      customerId: body.customerId || 'usr-unknown',
      status: body.status || 'pending',
      total: body.total || 0,
      currency: body.currency || 'USD'
    };
    await pm.state.set('orders:' + newOrder.id, newOrder);
    const ids = (await pm.state.get(ORDERS_IDS_KEY)) || [];
    ids.push(newOrder.id);
    await pm.state.set(ORDERS_IDS_KEY, ids);
    res.writeHead(201);
    res.end(JSON.stringify(newOrder));
    return;
  }

  // @endpoint GET /orders/:id
  if (method === 'GET' && orderId) {
    const order = await pm.state.get('orders:' + orderId);
    if (!order) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Order not found', id: orderId }));
      return;
    }
    res.writeHead(200);
    res.end(JSON.stringify(order));
    return;
  }

  // @endpoint PUT /orders/:id
  if (method === 'PUT' && orderId) {
    const existing = await pm.state.get('orders:' + orderId);
    if (!existing) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Order not found', id: orderId }));
      return;
    }
    const body = await readBody(req);
    const updated = {
      id: orderId,
      customerId: body.customerId || existing.customerId,
      status: body.status || existing.status,
      total: body.total !== undefined ? body.total : existing.total,
      currency: body.currency || existing.currency
    };
    await pm.state.set('orders:' + orderId, updated);
    res.writeHead(200);
    res.end(JSON.stringify(updated));
    return;
  }

  // @endpoint PATCH /orders/:id
  if (method === 'PATCH' && orderId) {
    const existing = await pm.state.get('orders:' + orderId);
    if (!existing) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Order not found', id: orderId }));
      return;
    }
    const body = await readBody(req);
    const patched = Object.assign({}, existing, body, { id: orderId });
    await pm.state.set('orders:' + orderId, patched);
    res.writeHead(200);
    res.end(JSON.stringify(patched));
    return;
  }

  // @endpoint DELETE /orders/:id
  if (method === 'DELETE' && orderId) {
    const existing = await pm.state.get('orders:' + orderId);
    if (!existing) {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Order not found', id: orderId }));
      return;
    }
    await pm.state.delete('orders:' + orderId);
    const ids = (await pm.state.get(ORDERS_IDS_KEY)) || [];
    await pm.state.set(ORDERS_IDS_KEY, ids.filter(i => i !== orderId));
    res.writeHead(204);
    res.end();
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Mock route not defined', method, url }));
});

server.listen(PORT, () => console.log('Orders mock running on port ' + PORT));
