import { OrderModel, Order } from "../../src/models/orders_model";
import { UserModel, User } from "../../src/models/users_model";
import { ProductModel, Product } from "../../src/models/products_model";

const orderModel = new OrderModel();
const userModel = new UserModel();
const productModel = new ProductModel();

describe("Order Model", () => {
  let testUser: User;
  let testProduct: Product;
  let orderId: number;

  beforeAll(async () => {
    // Create a test user
    testUser = await userModel.create({
      first_name: "Order",
      last_name: "Tester",
      password: "testpass",
    });
    // Create a test product
    testProduct = await productModel.create({
      name: "Test Product",
      price: 10.5,
      category: "Test",
    });
  });

  afterAll(async () => {
    if (testUser.id) await userModel.delete(testUser.id);
    if (testProduct.id) await productModel.delete(testProduct.id);
  });

  it("should create an order", async () => {
    const order: Order = {
      user_id: testUser.id as number,
      status: "active",
    };
    const result = await orderModel.create(order);
    expect(result.id).toBeDefined();
    expect(result.user_id).toBe(testUser.id as number);
    orderId = result.id as number;
  });

  it("should add product to order", async () => {
    const result = await orderModel.addProduct({
      order_id: orderId,
      product_id: testProduct.id as number,
      quantity: 2,
    });
    expect(result.id).toBeDefined();
    expect(result.quantity).toBe(2);
  });

  it("should get current order for user", async () => {
    const order = await orderModel.currentOrderByUser(testUser.id as number);
    expect(order.id).toBe(orderId);
    expect(order.status).toBe("active");
  });

  it("should complete an order", async () => {
    const order = await orderModel.complete(orderId);
    expect(order.status).toBe("complete");
  });

  it("should get completed orders for user", async () => {
    const orders = await orderModel.completedOrdersByUser(
      testUser.id as number,
    );
    expect(orders.length).toBeGreaterThan(0);
    expect(orders[0].status).toBe("complete");
  });

  it("should delete an order", async () => {
    const result = await orderModel.delete(orderId);
    expect(result).toBeTrue();
  });
});
