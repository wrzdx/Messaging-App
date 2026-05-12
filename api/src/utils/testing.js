import "dotenv/config"
import jwt from "jsonwebtoken"
import { createUser } from "../services/user.service"

export async function createTestUser() {
  const user = await createUser("tester", "tester", "psw")

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET)

  return { user, token }
}