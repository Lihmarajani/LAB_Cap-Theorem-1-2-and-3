// 1. Setup Database
use lab3_performance

// 2. Data Generation Function
function generateProducts(count) {
  const products = [];
  for (let i = 0; i < count; i++) {
    products.push({
      product_id: i,
      name: `Product ${i}`,
      category: `Category ${Math.floor(Math.random() * 10)}`,
      price: Math.random() * 1000,
      stock: Math.floor(Math.random() * 1000),
      tags: Array.from({length: 5}, () => `tag${Math.floor(Math.random() * 50)}`),
      created_at: new Date()
    });
  }
  return products;
}

// 3. Insert 100,000 Documents (This will take a moment!)
db.products.insertMany(generateProducts(100000))

// 4. Test queries BEFORE indexing (Look for "COLLSCAN" and "executionTimeMillis")
db.products.find({ category: "Category 5" }).explain("executionStats")
db.products.find({ price: { $gt: 500 } }).explain("executionStats")
db.products.find({ tags: "tag25" }).explain("executionStats")

// 5. Create the Indexes
db.products.createIndex({ category: 1 })
db.products.createIndex({ category: 1, price: -1 })
db.products.createIndex({ tags: 1 })
db.products.createIndex({ name: "text" })

// 6. Test queries AFTER indexing (Look for "IXSCAN" and lower "executionTimeMillis")
db.products.find({ category: "Category 5" }).hint({ category: 1 }).explain("executionStats")

// 7. Get Index Statistics
db.products.getIndexes()
db.products.stats()

// 8. Final Compound Query Optimization
db.products.find({
  category: "Category 5",
  price: { $gt: 500 }
}).hint({ category: 1, price: -1 }).explain("executionStats")