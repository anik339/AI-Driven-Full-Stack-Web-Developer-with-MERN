// Lesson 36: MongoDB Data Modeling: Embed vs Reference
// বাংলা: document design, embedding, referencing, one-to-one/one-to-many.
// Embedded model: order-এর সঙ্গে address রাখলে একসাথে পড়া সহজ।
const embeddedOrder = { orderNo: 'ORD-1001', shippingAddress: { city: 'Dhaka', postalCode: '1207' } }; // embedded subdocument
printjson(embeddedOrder); // embedded shape দেখো
// Referenced model: বড়/shared customer data আলাদা collection-এ রাখো।
const referencedOrder = { orderNo: 'ORD-1002', customerId: ObjectId('64b000000000000000000001') }; // reference id
printjson(referencedOrder); // referenced shape দেখো
