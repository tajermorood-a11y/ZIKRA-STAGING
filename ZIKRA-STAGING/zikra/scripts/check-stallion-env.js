const projectId = process.env.STALLION_PROJECT_ID;
const appToken = process.env.STALLION_APP_TOKEN;

const missing = [];
if (!projectId) missing.push('STALLION_PROJECT_ID');
if (!appToken) missing.push('STALLION_APP_TOKEN');

if (missing.length) {
  console.error('Missing Stallion configuration:', missing.join(', '));
  console.error('Set these variables before running the Stallion prebuild.');
  process.exit(1);
}

if (!appToken.startsWith('spb_')) {
  console.error('STALLION_APP_TOKEN must start with "spb_".');
  process.exit(1);
}

if (appToken.length !== 46) {
  console.error('STALLION_APP_TOKEN should be 46 characters according to Stallion documentation.');
  process.exit(1);
}

console.log('Stallion environment configuration looks structurally valid.');
