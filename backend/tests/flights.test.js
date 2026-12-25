const { app, request, loginToken, mockPool, mockConnection } = require('./helpers');

const validFlight = {
  flight_no: 'TK123',
  date_time: '2026-01-15T10:00:00',
  duration_min: 90,
  distance_km: 450,
  vehicle_type_id: 1,
  source_airport_code: 'IST',
  destination_airport_code: 'ESB'
};

let auth;
beforeAll(async () => { auth = { Authorization: `Bearer ${await loginToken()}` }; });

test('GET /flights uçuşları döner', async () => {
  mockPool.query.mockResolvedValue([[{ flight_id: 1, flight_no: 'TK123' }]]);
  const res = await request(app).get('/flights').set(auth);
  expect(res.status).toBe(200);
  expect(res.body).toEqual([{ flight_id: 1, flight_no: 'TK123' }]);
});

test('GET /flights/:id uçuş yoksa 404 döner', async () => {
  mockPool.query.mockResolvedValue([[]]);
  expect((await request(app).get('/flights/999').set(auth)).status).toBe(404);
});

test('veritabanı hatası ayrıntı sızdırmadan 500 döner', async () => {
  mockPool.query.mockRejectedValue(new Error('gizli ayrinti'));
  const res = await request(app).get('/flights').set(auth);
  expect(res.status).toBe(500);
  expect(JSON.stringify(res.body)).not.toContain('gizli ayrinti');
});

test('POST /flights uçuşu ve havalimanlarını tek işlemde kaydeder', async () => {
  mockConnection.query.mockResolvedValue([{ insertId: 42 }]);
  const res = await request(app).post('/flights').set(auth).send(validFlight);
  expect(res.status).toBe(201);
  expect(res.body.flight_id).toBe(42);
  expect(mockConnection.query).toHaveBeenCalledTimes(3);
  expect(mockConnection.commit).toHaveBeenCalledTimes(1);
});

test('POST /flights kayıt yarıda kalırsa geri alır', async () => {
  mockConnection.query.mockResolvedValueOnce([{ insertId: 42 }]).mockRejectedValueOnce(new Error('db'));
  const res = await request(app).post('/flights').set(auth).send(validFlight);
  expect(res.status).toBe(500);
  expect(mockConnection.rollback).toHaveBeenCalledTimes(1);
  expect(mockConnection.commit).not.toHaveBeenCalled();
  expect(mockConnection.release).toHaveBeenCalledTimes(1);
});

test.each([
  ['flight_no', ''],
  ['date_time', 'tarih-degil'],
  ['duration_min', 0],
  ['distance_km', -5],
  ['vehicle_type_id', '1'],
  ['source_airport_code', ''],
  ['destination_airport_code', undefined]
])('POST /flights geçersiz %s değerini reddeder', async (field, value) => {
  const res = await request(app).post('/flights').set(auth).send({ ...validFlight, [field]: value });
  expect(res.status).toBe(400);
  expect(res.body.errors.join(' ')).toContain(field);
});
