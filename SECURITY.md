Thanks for helping make GitHub safe for everyone.

# Security Architecture - Taiwan Defection System

## Overview

This application handles sensitive defection and intelligence reports. Security is paramount. This document outlines the security architecture and considerations.

## Authentication & Authorization

### GitHub-Based Authentication
- **No Password Management**: The application uses GitHub's identity system via `spark.user()` API
- **Owner-Only Access**: Only the GitHub user who owns this application can access the reports dashboard
- **Zero Trust**: No credentials are stored in the application code or database
- **Session Management**: Authentication state is managed in React state (not persisted)

### Previous Security Issues (FIXED)
- ❌ **REMOVED**: Hard-coded credentials in frontend code
- ❌ **REMOVED**: Client-side password validation without backend
- ❌ **REMOVED**: Random password generation stored in browser
- ✅ **IMPLEMENTED**: GitHub OAuth-based identity verification
- ✅ **IMPLEMENTED**: Owner-only access control

## Data Storage & Privacy

### Local Browser Storage
- **Storage Method**: Uses `spark.kv` API (browser-based key-value store)
- **No Cloud Sync**: Data is stored locally in the browser, never transmitted to external servers
- **Data Ownership**: Users control their data through their browser storage
- **Clearing Data**: Users can clear all data by clearing browser storage

### Data Sensitivity
- Reports contain:
  - Personal identifying information (names, ages, locations)
  - Intelligence information (potentially classified)
  - Contact details (phone, email, preferred communication methods)
  
### Security Warnings
The application displays prominent security notices warning users:
- Data is stored in browser local storage
- Do not use on public or shared devices
- Browser data can be accessed by others with physical access
- Regular browser data clearing is recommended

## Security Recommendations

### For Users
1. **Private Devices Only**: Only use this application on personal, secure devices
2. **Secure Networks**: Use trusted, encrypted network connections
3. **Clear Data**: Regularly clear browser data when not actively using the application
4. **Physical Security**: Ensure device is password-protected and not left unattended
5. **Incognito Mode**: Consider using browser incognito/private mode for extra security

### For Administrators (App Owners)
1. **GitHub Account Security**: Enable 2FA on your GitHub account
2. **Access Control**: Do not share your GitHub credentials
3. **Regular Audits**: Periodically review submitted reports
4. **Data Retention**: Establish a policy for how long to retain sensitive reports
5. **Incident Response**: Have a plan for what to do if data is compromised

## Known Limitations

### Frontend-Only Security
- **No Backend**: All logic runs in the browser (no server-side validation)
- **Client-Side Storage**: Data can be accessed by anyone with physical access to the device
- **No Encryption at Rest**: Data is stored in plaintext in browser storage
- **No Audit Trail**: No logging of who accessed what reports and when

### Browser Security Dependencies
- Security depends on browser's security model
- Vulnerable to:
  - Browser extensions with storage access
  - Malware on the device
  - Physical device access
  - Browser vulnerabilities

## Recommended Improvements (Future)

For higher security requirements, consider:

1. **End-to-End Encryption**: Encrypt reports before storing in browser
2. **Backend Authentication**: Implement proper OAuth flow with backend validation
3. **Audit Logging**: Track all access to sensitive reports
4. **Role-Based Access**: Support multiple administrators with different permission levels
5. **Data Encryption at Rest**: Encrypt browser storage data
6. **Secure Communication**: Implement encrypted communication channels for report submission
7. **Self-Destruct**: Auto-delete reports after a certain time period
8. **Multi-Factor Authentication**: Require additional verification beyond GitHub login

## Security Contact

If you discover a security vulnerability in this application:

**Please do not report security vulnerabilities through public GitHub issues, discussions, or pull requests.**

Instead, please send an email to opensource-security[@]github.com.

Please include as much of the information listed below as you can to help us better understand and resolve the issue:

  * The type of issue (e.g., buffer overflow, SQL injection, or cross-site scripting)
  * Full paths of source file(s) related to the manifestation of the issue
  * The location of the affected source code (tag/branch/commit or direct URL)
  * Any special configuration required to reproduce the issue
  * Step-by-step instructions to reproduce the issue
  * Proof-of-concept or exploit code (if possible)
  * Impact of the issue, including how an attacker might exploit the issue

This information will help us triage your report more quickly.

## Policy

See [GitHub's Safe Harbor Policy](https://docs.github.com/en/site-policy/security-policies/github-bug-bounty-program-legal-safe-harbor#1-safe-harbor-terms)
