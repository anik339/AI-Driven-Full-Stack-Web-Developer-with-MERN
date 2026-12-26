// বাংলা নোট: process.env দিয়ে configuration, secrets code-এর বাইরে রাখো।
// নিজে Practice: output আগে অনুমান করো, তারপর value বদলে আবার Run করো।
// For PowerShell, set environment var: $env:APP_NAME='My Backend'
// Reading environment variables avoids hardcoding configuration.
const appName = process.env.APP_NAME || 'Node Practice App';
const port = Number(process.env.PORT) || 4104;
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be between 1 and 65535');
}
console.log('Application:', appName);
console.log('Configured port:', port);
// Do NOT print API tokens or passwords to console.
