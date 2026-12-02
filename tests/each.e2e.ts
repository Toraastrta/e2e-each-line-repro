import { test } from 'e2e';

test.each([
  ['standard', '5.00'],
  ['express', '15.00'],
])('ships %s for %s', async () => {});

test.for([
  { plan: 'Free' },
  { plan: 'Pro' },
])('upgrades from $plan', async () => {});

test(
  'a plain test written over several lines',
  async () => {},
);
