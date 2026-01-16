// src/schemas/user.schema.js

export const UserSchema = {
  type: "object",
  properties: {
    id: { type: "number", example: 1 },
    name: { type: "string", example: "Zack" },
    email: { type: "string", example: "zack@mail.com" }
  }
}

export const CreateUserSchema = {
  type: "object",
  required: ["name", "email"],
  properties: {
    name: { type: "string", example: "Zack" },
    email: { type: "string", example: "zack@mail.com" }
  }
}