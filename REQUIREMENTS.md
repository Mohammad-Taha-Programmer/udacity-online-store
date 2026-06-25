# Storefront Backend Requirements

## Database Tables

### Users Table

<table>
    <tr>
        <td>Column</td><td>Type</td><td>Conditions</td>
    <tr>
    <tr>
        <td>id</td>
        <td>SERIAL</td>
        <td>PRIMARY KEY</td>
    </tr>
     <tr>
        <td>first_name</td>
        <td>VARCHAR(100)</td>
        <td>NOT NULL</td>
    </tr>
      <tr>
        <td>last_name</td>
        <td>VARCHAR(100)</td>
        <td>NOT NULL</td>
    </tr>
      <tr>
        <td>password</td>
        <td>VARCHAR(255)</td>
        <td>NOT NULL</td>
    </tr>
    <tr>
        <td>created_at</td>
        <td>TIMESTAMP</td>
        <td>DEFAULT CURRENT_TIMESTAMP</td>
    </tr>
 
</table>

### Products Table

<table>
    <tr>
        <td>Column</td><td>Type</td><td>Conditions</td>
    <tr>
    <tr>
        <td>id</td>
        <td>SERIAL</td>
        <td>PRIMARY KEY</td>
    </tr>
     <tr>
        <td>name</td>
        <td>VARCHAR(200)</td>
        <td>NOT NULL</td>
    </tr>
      <tr>
        <td>price</td>
        <td>NUMERIC(10,2)</td>
        <td>NOT NULL</td>
    </tr>
      <tr>
        <td>category</td>
        <td>VARCHAR(100)</td>
        <td></td>
    </tr>
    <tr>
        <td>created_at</td>
        <td>TIMESTAMP</td>
        <td>DEFAULT CURRENT_TIMESTAMP</td>
    </tr>
 
</table>

### Orders Table

<table>
    <tr>
        <td>Column</td><td>Type</td><td>Conditions</td>
    <tr>
    <tr>
        <td>id</td>
        <td>SERIAL</td>
        <td>PRIMARY KEY</td>
    </tr>
     <tr>
        <td>user_id</td>
        <td>INTEGER</td>
        <td>REFERENCES users(id) ON DELETE CASCADE</td>
    </tr>
     <tr>
        <td>status</td>
        <td>VARCHAR(20)</td>
        <td>DEFAULT 'active'</td>
    </tr>
        <td>created_at</td>
        <td>TIMESTAMP</td>
        <td>DEFAULT CURRENT_TIMESTAMP</td>
    </tr>
</table>

### Order_Products Table (junction)

<table>
    <tr>
        <td>Column</td><td>Type</td><td>Conditions</td>
    <tr>
    <tr>
        <td>id</td>
        <td>SERIAL</td>
        <td>PRIMARY KEY</td>
    </tr>
     <tr>
        <td>order_id</td>
        <td>INTEGER</td>
        <td>REFERENCES orders(id) ON DELETE CASCADE</td>
    </tr>
     <tr>
        <td>product_id</td>
        <td>INTEGER</td>
        <td>REFERENCES products(id) ON DELETE CASCADE</td>
    </tr>
        <td>quantity</td>
        <td>INTEGER</td>
        <td>NOT NULL</td>
    </tr>
</table>

---

## API Routes

<table>
    <tr>
        <td>Method</td>
        <td>Endpoint</td>
        <td>Description</td>
        <td>Authentication Required</td>
    </tr>
    <tr>
        <td>POST</td> <td>/auth/login</td> <td>Authenticate user, return JWT</td> <td>No</td>
    </tr>
        <tr>
        <td>GET</td> <td>/users</td> <td>List all users</td> <td>Yes</td>
    </tr>
    <tr>
        <td>GET</td> <td>/users/:id</td> <td>Get user by ID</td> <td>Yes</td>
    </tr>
    <tr>
        <td>POST</td> <td>/users</td> <td>Create a new user</td> <td>No</td>
    </tr>
    <tr>
        <td>PUT</td> <td>/users/:id</td> <td>Update user (first_name, last_name)</td> <td>Yes</td>
    </tr>
    <tr>
        <td>DELETE</td> <td>/users/:id</td> <td>Delete user</td> <td>Yes</td>
    </tr>
    <tr>
        <td>GET</td> <td>/products</td> <td>List all products</td> <td>No</td>
    </tr>
    <tr>
        <td>GET</td> <td>/products/:id</td> <td>Get product by ID </td> <td>No</td>
    </tr>
    <tr>
        <td>POST</td> <td>/products</td> <td>Create a new product</td> <td>Yes</td>
    </tr>
    <tr>
        <td>PUT</td> <td>/products/:id</td> <td>Update product</td> <td>Yes</td>
    </tr>
    <tr>
        <td>DELETE</td> <td>/products/:id</td> <td>Delete product</td> <td>Yes</td>
    </tr>
    <tr>
        <td>GET</td> <td>/orders/current/:user_id</td> <td>Get active order for user</td> <td>Yes</td>
    </tr>
    <tr>
        <td>GET</td> <td>/orders/complete/:user_id</td> <td>Get completed orders for user</td> <td>Yes</td>
    </tr>
    <tr>
        <td>POST</td> <td>/orders</td> <td>Create a new order (status=active)</td> <td>Yes</td>
    </tr>
    <tr>
        <td>POST</td> <td>/orders/:id/products</td> <td>Add product to an order</td> <td>Yes</td>
    </tr>
    <tr>
        <td>PUT</td> <td>/orders/:id/complete</td> <td>Mark order as complete</td> <td>Yes</td>
    </tr>
    <tr>
        <td>DELETE</td> <td>/orders/:id </td> <td>Cancel/delete order</td> <td>Yes</td>
    </tr>

</table>