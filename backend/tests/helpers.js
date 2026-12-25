const request = require('supertest');

// MySQL yerine sahte bir pool kullanılır. Böylece testler veritabanı istemez,
// ama gerçek Express uygulaması ve route kodu çalışır.
const mockConnection = {
  query: jest.fn(),
  beginTransaction: jest.fn().mockResolvedValue(),
  commit: jest.fn().mockResolvedValue(),
  rollback: jest.fn().mockResolvedValue(),
  release: jest.fn()
};
const mockPool = {
  query: jest.fn(),
  getConnection: jest.fn().mockResolvedValue(mockConnection)
};
jest.mock('mysql2/promise', () => ({ createPool: () => mockPool }));

const app = require('../index');

async function loginToken(username = 'admin', password = 'admin123') {
  const res = await request(app).post('/auth/login').send({ username, password });
  return res.body.token;
}

beforeEach(() => {
  mockPool.query.mockReset();
  mockConnection.query.mockReset();
  mockConnection.commit.mockClear();
  mockConnection.rollback.mockClear();
  mockConnection.release.mockClear();
});

beforeAll(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

module.exports = { app, request, loginToken, mockPool, mockConnection };
