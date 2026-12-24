// Lesson 39: Backup, Restore and Database Security Basics
// বাংলা: mongodump, mongorestore, users, roles, network access, secrets.
print('Backup command (run in terminal, not mongosh): mongodump --uri="<URI>" --out=./backup'); // backup instruction
print('Restore command (run in terminal): mongorestore --uri="<URI>" ./backup'); // restore instruction
print('Use least-privilege database users and keep credentials in environment variables.'); // security reminder
