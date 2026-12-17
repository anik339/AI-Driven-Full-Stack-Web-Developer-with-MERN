// A service contains reusable application/business logic.
function getStatus() {
  return { status: 'ok', service: 'folder-structure-demo', checkedAt: new Date().toISOString() };
}
module.exports = { getStatus };
