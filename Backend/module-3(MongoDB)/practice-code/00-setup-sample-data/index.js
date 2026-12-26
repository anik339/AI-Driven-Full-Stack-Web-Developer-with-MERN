// MongoDB Module 03 — Sample Database Setup
// Run from Backend/:
// mongosh "mongodb://127.0.0.1:27017/mern_learning" --file "module-3(MongoDB)/practice-code/00-setup-sample-data/index.js"

db.students.deleteMany({}); // শুধু learning database-এর students collection reset
db.products.deleteMany({}); // শুধু learning database-এর products collection reset
db.orders.deleteMany({}); // শুধু learning database-এর orders collection reset

db.students.insertMany([ // query ও aggregation practice-এর জন্য sample students
  {
    name: 'Nayeem',
    email: 'nayeem@example.com',
    age: 22,
    city: 'Dhaka',
    department: 'CSE',
    active: true,
    createdAt: ISODate('2025-01-10T09:00:00Z')
  },
  {
    name: 'Nadia',
    email: 'nadia@example.com',
    age: 21,
    city: 'Khulna',
    department: 'EEE',
    active: true,
    createdAt: ISODate('2025-02-12T09:00:00Z')
  },
  {
    name: 'Rafi',
    email: 'rafi@example.com',
    age: 24,
    city: 'Dhaka',
    department: 'CSE',
    active: false,
    createdAt: ISODate('2025-03-15T09:00:00Z')
  },
  {
    name: 'Mina',
    email: 'mina@example.com',
    age: 23,
    city: 'Chattogram',
    department: 'BBA',
    active: true,
    createdAt: ISODate('2025-04-18T09:00:00Z')
  },
  {
    name: 'Sakib',
    email: 'sakib@example.com',
    age: 25,
    city: 'Rajshahi',
    department: 'CSE',
    active: true,
    createdAt: ISODate('2025-05-20T09:00:00Z')
  },
  {
    name: 'Anika',
    email: 'anika@example.com',
    age: 20,
    city: 'Dhaka',
    department: 'EEE',
    active: false,
    createdAt: ISODate('2025-06-22T09:00:00Z')
  },
  {
    name: 'Tanvir',
    email: 'tanvir@example.com',
    age: 26,
    city: 'Sylhet',
    department: 'CSE',
    active: true,
    createdAt: ISODate('2025-07-24T09:00:00Z')
  }
]); // 7টি student insert

db.products.insertMany([ // lookup ও inventory analysis-এর জন্য sample products
  {
    sku: 'KB-101',
    name: 'Wireless Keyboard',
    category: 'Electronics',
    description: 'Compact wireless keyboard',
    price: 1800,
    stock: 12,
    status: 'active',
    oldLabel: 'keyboard',
    createdAt: ISODate('2025-01-05T10:00:00Z')
  },
  {
    sku: 'MS-102',
    name: 'Wireless Mouse',
    category: 'Electronics',
    description: 'Ergonomic wireless mouse',
    price: 950,
    stock: 25,
    status: 'active',
    createdAt: ISODate('2025-02-05T10:00:00Z')
  },
  {
    sku: 'BK-201',
    name: 'MongoDB Guide',
    category: 'Books',
    description: 'Database learning book',
    price: 650,
    stock: 8,
    status: 'active',
    createdAt: ISODate('2025-03-05T10:00:00Z')
  },
  {
    sku: 'HD-301',
    name: 'USB Headphones',
    category: 'Electronics',
    description: 'Wired USB headphones',
    price: 1250,
    stock: 0,
    status: 'inactive',
    createdAt: ISODate('2025-04-05T10:00:00Z')
  },
  {
    sku: 'BK-202',
    name: 'Node.js Handbook',
    category: 'Books',
    description: 'Practical Node.js reference',
    price: 780,
    stock: 15,
    status: 'active',
    createdAt: ISODate('2025-05-05T10:00:00Z')
  }
]); // 5টি product insert

db.orders.insertMany([ // sales aggregation-এর জন্য orders
  {
    orderNo: 'ORD-1001',
    customerName: 'Nayeem',
    productSku: 'KB-101',
    quantity: 2,
    total: 3600,
    status: 'paid',
    createdAt: ISODate('2025-01-12T11:00:00Z')
  },
  {
    orderNo: 'ORD-1002',
    customerName: 'Nadia',
    productSku: 'MS-102',
    quantity: 1,
    total: 950,
    status: 'paid',
    createdAt: ISODate('2025-02-14T11:00:00Z')
  },
  {
    orderNo: 'ORD-1003',
    customerName: 'Rafi',
    productSku: 'BK-201',
    quantity: 3,
    total: 1950,
    status: 'pending',
    createdAt: ISODate('2025-03-16T11:00:00Z')
  },
  {
    orderNo: 'ORD-1004',
    customerName: 'Mina',
    productSku: 'KB-101',
    quantity: 1,
    total: 1800,
    status: 'paid',
    createdAt: ISODate('2025-04-19T11:00:00Z')
  },
  {
    orderNo: 'ORD-1005',
    customerName: 'Sakib',
    productSku: 'BK-202',
    quantity: 2,
    total: 1560,
    status: 'cancelled',
    createdAt: ISODate('2025-05-21T11:00:00Z')
  }
]); // 5টি order insert

print('Sample database is ready.'); // setup complete
print('Students:', db.students.countDocuments({})); // student count
print('Products:', db.products.countDocuments({})); // product count
print('Orders:', db.orders.countDocuments({})); // order count
