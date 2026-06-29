const ActiveDirectory = require('activedirectory2');

/**
 * Active Directory Service
 * Handles interaction with AD for authentication and user information
 */
class ADService {
    constructor() {
        this.config = {
            url: process.env.AD_URL,
            baseDN: process.env.AD_BASE_DN,
            username: process.env.AD_USERNAME,
            password: process.env.AD_PASSWORD,
            attributes: {
                user: ['dn', 'distinguishedName', 'userPrincipalName', 'sAMAccountName', 'mail', 'displayName', 'givenName', 'sn', 'telephoneNumber', 'title', 'department'],
                group: ['dn', 'cn', 'description']
            }
        };

        this.enabled = process.env.AD_ENABLED === 'true';
    }

    /**
     * Authenticate a user against Active Directory
     * @param {string} username - User principal name (UPN) or sAMAccountName
     * @param {string} password - User password
     * @returns {Promise<Object>} - User details if successful
     */
    authenticate(username, password) {
        return new Promise((resolve, reject) => {
            if (!this.enabled) {
                return reject(new Error('Active Directory integration is disabled'));
            }

            const ad = new ActiveDirectory(this.config);

            // AD authenticates using UPN (e.g., user@domain.com)
            // If the user only provides 'user', we might need to append '@domain.com'
            let fullUsername = username;
            if (!username.includes('@') && process.env.AD_DOMAIN_NAME) {
                fullUsername = `${username}@${process.env.AD_DOMAIN_NAME}`;
            }

            ad.authenticate(fullUsername, password, (err, auth) => {
                if (err) {
                    return reject(err);
                }

                if (auth) {
                    // Fetch user info after successful authentication
                    ad.findUser(fullUsername, (err, user) => {
                        if (err) {
                            return reject(err);
                        }
                        if (!user) {
                            return reject(new Error('User authenticated but details not found in AD'));
                        }
                        resolve(user);
                    });
                } else {
                    reject(new Error('Authentication failed'));
                }
            });
        });
    }
}

module.exports = new ADService();
