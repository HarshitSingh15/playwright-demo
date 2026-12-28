import { test, expect } from '@playwright/test';

test('GET a user', async ({ request }) => {
  const response = await request.get('/users/1');;

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.name).toBe('Leanne Graham');
  expect(body.email).toContain('@');
});

test('POST creates a post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { title: 'hello', body: 'world', userId: 1 },
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.title).toBe('hello');
  expect(body.id).toBeDefined();
});

test('GET a user that does not exist returns 404', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/9999');

  expect(response.status()).toBe(404);
  expect(response.ok()).toBeFalsy();
});

test('response has JSON content type and a list', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users');

  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/json');

  const body = await response.json();
  expect(Array.isArray(body)).toBe(true);
  expect(body).toHaveLength(10);
  expect(body[0]).toHaveProperty('email');
});

test('chain: create a post, then read it back', async ({ request }) => {
  const createResponse = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: { title: 'chained', body: 'test', userId: 1 },
  });
  expect(createResponse.status()).toBe(201);

  const created = await createResponse.json();
  const newId = created.id;

  const getResponse = await request.get(`https://jsonplaceholder.typicode.com/posts/${newId - 100}`);
  expect(getResponse.status()).toBe(200);
});

test('send a token in a header', async ({ request }) => {
  const response = await request.get('https://httpbin.org/bearer', {
    headers: { Authorization: 'Bearer my-secret-token' },
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.authenticated).toBe(true);
  expect(body.token).toBe('my-secret-token');
});

test('no token is rejected with 401', async ({ request }) => {
  const response = await request.get('https://httpbin.org/bearer');

  expect(response.status()).toBe(401);
});

test('PUT replaces a post', async ({ request }) => {
  const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
    data: { id: 1, title: 'new title', body: 'new body', userId: 1 },
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.title).toBe('new title');
});

test('PATCH changes one field', async ({ request }) => {
  const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
    data: { title: 'only title changed' },
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.title).toBe('only title changed');
  expect(body.userId).toBe(1);
});

test('DELETE removes a post', async ({ request }) => {
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

  expect(response.status()).toBe(200);
});