const jwt = require('jsonwebtoken');
const { app, request, loginToken } = require('./helpers');

describe('POST /auth/login', () => {
  test('doğru bilgilerle token ve kullanıcı döner', async () => {
    const res = await request(app).post('/auth/login').send({ username: 'admin', password: 'admin123' });
    expect(res.status).toBe(200);
    expect(jwt.decode(res.body.token)).toMatchObject({ username: 'admin', role: 'Admin' });
    expect(res.body.user).not.toHaveProperty('password');
  });

  test('yanlış şifreyi reddeder', async () => {
    const res = await request(app).post('/auth/login').send({ username: 'admin', password: 'yanlis' });
    expect(res.status).toBe(401);
  });

  test('olmayan kullanıcıyı reddeder', async () => {
    const res = await request(app).post('/auth/login').send({ username: 'yok', password: 'x' });
    expect(res.status).toBe(401);
  });

  test('eksik alanda 400 döner', async () => {
    const res = await request(app).post('/auth/login').send({ username: 'admin' });
    expect(res.status).toBe(400);
  });
});

describe('Korumalı adresler', () => {
  const paths = ['/flights', '/cabincrew', '/vehicletypes', '/menus', '/roles', '/passengers', '/roster/1'];

  test.each(paths)('%s token olmadan 401 döner', async (path) => {
    expect((await request(app).get(path)).status).toBe(401);
  });

  test('başka anahtarla imzalanmış token reddedilir', async () => {
    const forged = jwt.sign({ userId: 1, role: 'Admin' }, 'baska-anahtar');
    const res = await request(app).get('/vehicletypes').set('Authorization', `Bearer ${forged}`);
    expect(res.status).toBe(403);
  });

  test('geçerli token ile erişilir', async () => {
    const res = await request(app).get('/vehicletypes').set('Authorization', `Bearer ${await loginToken()}`);
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });
});

test('GET /health token istemez', async () => {
  const res = await request(app).get('/health');
  expect(res.status).toBe(200);
  expect(res.body.status).toBe('ok');
});

test('bilinmeyen adres 404 döner', async () => {
  expect((await request(app).get('/yok')).status).toBe(404);
});
