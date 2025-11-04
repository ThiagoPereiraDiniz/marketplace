import { neon } from "@neondatabase/serverless"

async function setupDatabase() {
  const sql = neon(process.env.NEON_NEON_DATABASE_URL!)

  console.log("🔧 Setting up database...")

  try {
    // Create User table
    await sql`
      CREATE TABLE IF NOT EXISTS "User" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "email" TEXT NOT NULL UNIQUE,
        "name" TEXT,
        "password" TEXT NOT NULL,
        "role" TEXT NOT NULL DEFAULT 'CUSTOMER',
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `
    console.log("✅ User table created")

    // Create Product table
    await sql`
      CREATE TABLE IF NOT EXISTS "Product" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "name" TEXT NOT NULL,
        "slug" TEXT NOT NULL UNIQUE,
        "description" TEXT NOT NULL,
        "price" DECIMAL(10,2) NOT NULL,
        "images" TEXT[] NOT NULL,
        "category" TEXT NOT NULL,
        "stock" INTEGER NOT NULL DEFAULT 0,
        "sellerId" TEXT NOT NULL,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY ("sellerId") REFERENCES "User"("id") ON DELETE CASCADE
      )
    `
    console.log("✅ Product table created")

    // Create Order table
    await sql`
      CREATE TABLE IF NOT EXISTS "Order" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "userId" TEXT NOT NULL,
        "productId" TEXT NOT NULL,
        "stripePaymentId" TEXT NOT NULL,
        "amount" DECIMAL(10,2) NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'PENDING',
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE,
        FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE
      )
    `
    console.log("✅ Order table created")

    // Create Review table
    await sql`
      CREATE TABLE IF NOT EXISTS "Review" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "productId" TEXT NOT NULL,
        "userId" TEXT NOT NULL,
        "rating" INTEGER NOT NULL,
        "comment" TEXT NOT NULL,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE,
        FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
      )
    `
    console.log("✅ Review table created")

    // Create indexes for better performance
    await sql`CREATE INDEX IF NOT EXISTS "Product_sellerId_idx" ON "Product"("sellerId")`
    await sql`CREATE INDEX IF NOT EXISTS "Product_category_idx" ON "Product"("category")`
    await sql`CREATE INDEX IF NOT EXISTS "Order_userId_idx" ON "Order"("userId")`
    await sql`CREATE INDEX IF NOT EXISTS "Review_productId_idx" ON "Review"("productId")`
    console.log("✅ Indexes created")

    console.log("🎉 Database setup complete!")
  } catch (error) {
    console.error("❌ Error setting up database:", error)
    throw error
  }
}

setupDatabase()
