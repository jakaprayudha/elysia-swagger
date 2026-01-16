// src/index.js
import { Elysia } from "elysia"
import { swagger } from "@elysiajs/swagger"
import { userRoutes } from "./routes/users"

const app = new Elysia()
  .use(
    swagger({
      path: "/docs",
      documentation: {
        info: {
          title: "Elysia API",
          version: "1.0.0",
          description: "API documentation using Elysia + Swagger"
        }
      }
    })
  )

app.get("/", () => ({
  message: "Hello Elysia 🚀"
}))

app.use(userRoutes)

app.listen(3000)

console.log("🚀 Server running at http://localhost:3000")
console.log("📘 Swagger UI at http://localhost:3000/docs")