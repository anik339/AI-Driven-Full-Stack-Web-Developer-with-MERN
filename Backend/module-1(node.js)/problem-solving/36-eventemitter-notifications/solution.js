// Problem 36: EventEmitter notifications
// Explanation: Subscribe and emit an event with payload.
// Tip: Try the challenge BEFORE looking at this answer.
const {EventEmitter} = require('node:events');
const bus = new EventEmitter();
// Listener is called when the event is emitted.
bus.on('order.created', order => console.log('Notify:', order.id));
bus.emit('order.created', {id: 'ORD-1'});
