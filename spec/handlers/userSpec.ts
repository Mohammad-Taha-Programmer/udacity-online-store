import supertest from "supertest";
import app from "../../src/server";
import { UserModel } from "../../src/models/users_model";

const request = supertest(app);
let token: string;
let userId: number;

describe("User Endpoints", () => {
  beforeAll(async () => {
    // Create a test user and get token
    const res = await request.post("/users").send({
      first_name: "Test",
      last_name: "User",
      password: "test123",
    });
    token = res.body.token;
    userId = res.body.user.id;
  });

  afterAll(async () => {
    const model = new UserModel();
    await model.delete(userId);
  });

  it("GET /users should return 401 without token", async () => {
    const res = await request.get("/users");
    expect(res.status).toBe(401);
  });

  it("GET /users should return 200 with token", async () => {
    const res = await request
      .get("/users")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("GET /users/:id should return user", async () => {
    const res = await request
      .get(`/users/${userId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.first_name).toBe("Test");
  });

  it("POST /auth/login should return token", async () => {
    const res = await request.post("/auth/login").send({
      first_name: "Test",
      last_name: "User",
      password: "test123",
    });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});
