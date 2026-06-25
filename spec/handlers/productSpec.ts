import supertest from "supertest";
import app from "../../src/server";
import { UserModel } from "../../src/models/users_model";


const request = supertest(app);
let token: string;
let productId: number;

describe("Product Endpoints", () => {
  beforeAll(async () => {
    // Create user and get token
    const userRes = await request.post("/users").send({
      first_name: "Prod",
      last_name: "Tester",
      password: "pass",
    });
    token = userRes.body.token;
  });

  afterAll(async () => {
    const model = new UserModel();
    // Find user by name to delete
    const users = await model.index();
    const user = users.find((u) => u.first_name === "Prod");
    if (user?.id) await model.delete(user.id);
  });

  it("POST /products should require token", async () => {
    const res = await request
      .post("/products")
      .send({ name: "Test", price: 10 });
    expect(res.status).toBe(401);
  });

  it("POST /products should create product with token", async () => {
    const res = await request
      .post("/products")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Mouse",
        price: 29.99,
        category: "Accessories",
      });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Mouse");
    productId = res.body.id;
  });

  it("GET /products should list products", async () => {
    const res = await request.get("/products");
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it("GET /products/:id should get product", async () => {
    const res = await request.get(`/products/${productId}`);
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Mouse");
  });

  it("PUT /products/:id should update product", async () => {
    const res = await request
      .put(`/products/${productId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Wireless Mouse",
        price: 39.99,
        category: "Accessories",
      });
    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Wireless Mouse");
  });

  it("DELETE /products/:id should delete product", async () => {
    const res = await request
      .delete(`/products/${productId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
  });
});
