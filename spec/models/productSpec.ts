import { ProductModel } from "../../src/models/product";
import { Product } from "../../src/types";

const model = new ProductModel();

describe("Product Model", () => {
  let createdProductId: number;

  it("should create a product", async () => {
    const product: Product = {
      name: "Laptop",
      price: 999.99,
      category: "Electronics",
    };
    const result = await model.create(product);
    expect(result.id).toBeDefined();
    expect(result.name).toBe("Laptop");
    createdProductId = result.id as number;
  });

  it("should index products", async () => {
    const products = await model.index();
    expect(products.length).toBeGreaterThan(0);
  });

  it("should show a product", async () => {
    const product = await model.show(createdProductId);
    expect(product.name).toBe("Laptop");
  });

  it("should update a product", async () => {
    const updated = await model.update(createdProductId, {
      name: "Gaming Laptop",
      price: 1299.99,
      category: "Electronics",
    });
    expect(updated.name).toBe("Gaming Laptop");
  });

  it("should delete a product", async () => {
    const result = await model.delete(createdProductId);
    expect(result).toBeTrue();
  });
});
