import { expect, test } from 'bun:test';
import { config } from 'dotenv';

config({ quiet: true });

test('anonymous visitors cannot list knowledgebase files', async () => {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? process.env.VITE_SUPABASE_ANON_KEY;
  expect(url).toBeTruthy();
  expect(key).toBeTruthy();

  const response = await fetch(`${url}/storage/v1/object/list/knowledgebase`, {
    method: 'POST',
    headers: {
      apikey: key!,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prefix: '', limit: 100 }),
  });

  expect(response.status).toBe(200);
  expect(await response.json()).toEqual([]);
});