// src/routes/users.js
import { UserSchema, CreateUserSchema } from "../schemas/user.schema"

export const userRoutes = (app) =>
  app
    .get(
      "/users",
      () => [
        { id: 1, name: "Zack", email: "zack@mail.com" },
        { id: 2, name: "Developer", email: "dev@mail.com" }
      ],
      {
        response: {
          200: {
            type: "array",
            items: UserSchema
          }
        },
        detail: {
          tags: ["Users"],
          summary: "Get all users"
        }
      }
    )

    .post(
      "/users",
      ({ body }) => ({
        success: true,
        data: body
      }),
      {
        body: CreateUserSchema,
        response: {
          200: {
            type: "object",
            properties: {
              success: { type: "boolean" },
              data: UserSchema
            }
          }
        },
        detail: {
          tags: ["Users"],
          summary: "Create user"
        }
      }
    )