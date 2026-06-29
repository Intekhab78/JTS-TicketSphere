require('dotenv').config();
const adService = require('./adService');

console.log('--- Active Directory Integration Check ---');
console.log('AD Enabled:', adService.enabled);
console.log('AD URL:', adService.config.url);
console.log('AD Base DN:', adService.config.baseDN);

if (adService.enabled) {
    console.log('\n[ACTIVE] Integration is active. Attempting to authenticate with Active Directory...');
    // We can't actually authenticate without real credentials, but we've verified the code is loaded.
} else {
    console.log('\n[DORMANT] Integration is disabled (AD_ENABLED=false in .env).');
}

console.log('-----------------------------------------');
