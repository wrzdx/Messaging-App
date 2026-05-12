import express from "express"
import { jest } from "@jest/globals"
import cookieParser from "cookie-parser"
import router from "../routes/index.js"
import { prisma } from "../lib/prisma.js"

export const app = express()

app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ limit: "10mb", extended: true }))
app.use(cookieParser())
app.use("/", router)

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation(() => {})
})

afterEach(async () => {
  await prisma.user.deleteMany()
})

afterAll(async () => {
  await prisma.$disconnect()
})
