// This is deliberately NOT an authentication implementation.
// Inspect header/payload only; never trust decoded claims without verification.
const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
const sample = encode({ alg: 'HS256', typ: 'JWT' }) + '.' +
  encode({ sub: 'demo-user', exp: 1234567890 }) + '.not-a-valid-signature';
const [header, payload] = sample.split('.');
console.log('Header:', JSON.parse(Buffer.from(header, 'base64url')));
console.log('Claims:', JSON.parse(Buffer.from(payload, 'base64url')));
console.log('UNVERIFIED DEMO: never authorize a request with these decoded claims.');
