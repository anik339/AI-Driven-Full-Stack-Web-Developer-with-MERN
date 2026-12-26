// Lesson 37: Schema Validation with $jsonSchema
// বাংলা: required, bsonType, enum, minimum এবং validationAction.
db.validated_products_demo.drop(); // আগের demo collection থাকলে সরাও
db.createCollection('validated_products_demo', { // validation সহ collection
  validator: { $jsonSchema: { // JSON Schema validation rule
      bsonType: 'object', // document অবশ্যই object
      required: ['name', 'price'], // এই field দুটো বাধ্যতামূলক
      properties: { // field-specific rules
        name: { bsonType: 'string', minLength: 2 }, // name string
        price: { bsonType: ['int', 'long', 'double', 'decimal'], minimum: 0 } // price non-negative number
      }
    } },
  validationAction: 'error' // invalid document reject
});
// Demo collection শেষে manually drop করতে পারো: db.validated_products_demo.drop();
