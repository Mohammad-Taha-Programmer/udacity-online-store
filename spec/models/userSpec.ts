import { UserModel, User } from "../../src/models/users_model";


const model = new UserModel();

describe("User Model", () => {
  let createdUserId: number;

  it("should create a user", async () => {
    const user: User = {
      first_name: "John",
      last_name: "Doe",
      password: "password123",
    };
    const result = await model.create(user);
    expect(result.id).toBeDefined();
    expect(result.first_name).toBe("John");
    createdUserId = result.id as number;
  });

  it("should index users", async () => {
    const users = await model.index();
    expect(users.length).toBeGreaterThan(0);
  });

  it("should show a user", async () => {
    const user = await model.show(createdUserId);
    expect(user.first_name).toBe("John");
  });

  it("should update a user", async () => {
    const updated = await model.update(createdUserId, {
      first_name: "Jane",
      last_name: "Doe",
      password: "newpass",
    });
    expect(updated.first_name).toBe("Jane");
  });

  it("should delete a user", async () => {
    const result = await model.delete(createdUserId);
    expect(result).toBeTrue();
  });

  it("should authenticate a user", async () => {
    // First create a user to authenticate
    const user: User = {
      first_name: "Auth",
      last_name: "Test",
      password: "secret",
    };
    const newUser = await model.create(user);
    const auth = await model.authenticate("Auth", "Test", "secret");
    expect(auth).toBeDefined();
    if (auth) expect(auth.id).toBe(newUser.id);
    await model.delete(newUser.id as number);
  });
});
