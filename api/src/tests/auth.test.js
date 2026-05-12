import request from "supertest"
import { app } from "./setup.js"
import { createTestUser } from "../utils/testing"

describe("GET /auth/me", () => {
  test("should return unauthorized", async () => {
    const res = await request(app).get("/auth/me")

    expect(res.statusCode).toBe(401)
  })

  test("should return user", async () => {
    const { token, user } = await createTestUser()
    const res = await request(app)
      .get("/auth/me")
      .set("Cookie", [`token=${token}`])

    expect(res.statusCode).toBe(200)
    expect(res.body.user.id).toBe(user.id)
  })
})

describe("POST /auth/register", () => {
  const endpoint = "/auth/register"
  test("correct data", async () => {
    data = {
      username: "tester",
      fullName: "Tester",
      password: "password",
    }
    const res = await request(app).post(endpoint).send(data)

    expect(res.statusCode).toBe(201)
    expect(res.body.user.username).toBe(data.username)
    const cookies = res.headers["set-cookie"]

    expect(cookies).toBeDefined()
    expect(cookies[0]).toContain("token=")
    expect(cookies[0]).toContain("HttpOnly")
  })

  test("empty username", async () => {
    data = {
      fullName: "Tester",
      password: "password",
    }
    const res = await request(app).post(endpoint).send(data)

    expect(res.statusCode).toBe(400)
  })

  test("short username", async () => {
    data = {
      username: "u",
      fullName: "Tester",
      password: "password",
    }
    const res = await request(app).post(endpoint).send(data)

    expect(res.statusCode).toBe(400)
  })

  test("long username", async () => {
    data = {
      username: "123456789012345678901234567890123456789012345678901",
      fullName: "Tester",
      password: "password",
    }
    const res = await request(app).post(endpoint).send(data)

    expect(res.statusCode).toBe(400)
  })

  test("empty fullName", async () => {
    data = {
      username: "tester",
      password: "password",
    }
    const res = await request(app).post(endpoint).send(data)

    expect(res.statusCode).toBe(400)
  })

  test("short fullName", async () => {
    data = {
      username: "tester",
      fullName: "u",
      password: "password",
    }
    const res = await request(app).post(endpoint).send(data)

    expect(res.statusCode).toBe(400)
  })

  test("long fullName", async () => {
    data = {
      username: "tester",
      fullName: "123456789012345678901234567890123456789012345678901",
      password: "password",
    }
    const res = await request(app).post(endpoint).send(data)

    expect(res.statusCode).toBe(400)
  })

  test("empty password", async () => {
    data = {
      username: "tester",
      fullName: "Tester",
    }
    const res = await request(app).post(endpoint).send(data)

    expect(res.statusCode).toBe(400)
  })

  test("short password", async () => {
    data = {
      username: "tester",
      fullName: "Tester",
      password: "passwor",
    }
    const res = await request(app).post(endpoint).send(data)

    expect(res.statusCode).toBe(400)
  })

  test("long password", async () => {
    data = {
      username: "tester",
      fullName: "Tester",
      password: "123456789012345678901234567890123456789012345678901",
    }
    const res = await request(app).post(endpoint).send(data)

    expect(res.statusCode).toBe(400)
  })
})
