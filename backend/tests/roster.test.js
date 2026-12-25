const { app, request, loginToken, mockPool, mockConnection } = require('./helpers');

let auth;
beforeAll(async () => { auth = { Authorization: `Bearer ${await loginToken()}` }; });

const ruleResult = (body, code) => body.rules.find((r) => r.code === code).passed;

describe('POST /roster/validate', () => {
  const valid = {
    pilots: [{}, {}],
    cabinCrew: [{}, {}],
    passengers: [{}, {}],
    aircraftCapacity: 2,
    duration_min: 1440,
    distance_km: 15000
  };

  test('sınır değerlerde bütün kurallar geçer', async () => {
    const res = await request(app).post('/roster/validate').set(auth).send(valid);
    expect(res.body.rules.map((r) => r.passed)).toEqual([true, true, true, true]);
  });

  test.each([
    ['DR-01', 'tek pilot', { pilots: [{}] }],
    ['DR-02', 'çok uzun mesafe', { distance_km: 15001 }],
    ['DR-02', 'çok uzun süre', { duration_min: 1441 }],
    ['DR-03', 'tek kabin görevlisi', { cabinCrew: [{}] }],
    ['DR-04', 'kapasite aşımı', { passengers: [{}, {}, {}] }]
  ])('%s kuralı kalır: %s', async (code, _name, change) => {
    const res = await request(app).post('/roster/validate').set(auth).send({ ...valid, ...change });
    expect(ruleResult(res.body, code)).toBe(false);
  });
});

describe('POST /roster/generate', () => {
  test('flight_id yoksa 400 döner', async () => {
    expect((await request(app).post('/roster/generate').set(auth).send({})).status).toBe(400);
  });

  test('uçuş yoksa 404 döner', async () => {
    mockPool.query.mockResolvedValue([[]]);
    expect((await request(app).post('/roster/generate').set(auth).send({ flight_id: 9 })).status).toBe(404);
  });

  test('ekibi ayırır ve bebekleri koltuk kapasitesine saymaz', async () => {
    const crew = (id, role) => ({ crew_id: id, first_name: 'Ad', last_name: `${id}`, crew_rank: role, crew_role: role });
    const passenger = (id, type) => ({ passenger_id: id, first_name: 'Yolcu', last_name: `${id}`, passenger_type: type });
    mockPool.query
      .mockResolvedValueOnce([[{ flight_id: 1, flight_no: 'TK123', seat_count: 1, distance_km: 450, duration_min: 90 }]])
      .mockResolvedValueOnce([[crew(1, 'Captain'), crew(2, 'First Officer'), crew(3, 'Purser'), crew(4, 'Flight Attendant')]])
      .mockResolvedValueOnce([[passenger(1, 'ADULT'), passenger(2, 'INFANT')]]);

    const res = await request(app).post('/roster/generate').set(auth).send({ flight_id: 1 });
    expect(res.status).toBe(200);
    expect(res.body.pilots.map((p) => p.id)).toEqual([1, 2]);
    expect(res.body.cabinCrew.map((c) => c.id)).toEqual([3, 4]);
    expect(ruleResult(res.body, 'DR-04')).toBe(true);
  });
});

describe('POST /roster/approve', () => {
  test('flight_id yoksa 400 döner', async () => {
    expect((await request(app).post('/roster/approve').set(auth).send({ pilots: [] })).status).toBe(400);
  });

  test('roster, koltuk ve ekip kayıtlarını tek işlemde yazar', async () => {
    mockConnection.query.mockResolvedValue([{ insertId: 7 }]);
    const res = await request(app).post('/roster/approve').set(auth).send({
      flight_id: 1,
      pilots: [{ id: 1 }],
      cabinCrew: [{ id: 3 }],
      passengers: [{ id: 5, assignedSeat: 'A1' }]
    });
    expect(res.body).toMatchObject({ roster_id: 7, status: 'APPROVED' });
    expect(mockConnection.query).toHaveBeenCalledTimes(4);
    expect(mockConnection.commit).toHaveBeenCalledTimes(1);
  });
});
