## Node.js Practical
### Tasks for the topic "Sequelize"

Create a REST API with Node.js, Express, and Sequelize that lets users create, read, update, and delete products.

Use Node.js 20.17 or newer. Node.js 22 LTS is the version this starter is checked with. `sqlite3@6` does not install on Node.js 18, and it currently fails to build on Node.js 26.

#### Files to create

**config/db.js**  
Export the Sequelize instance itself:

```js
module.exports = sequelize;
```

Do not delete the `__mocks__` folder inside `config`. Tests replace `config/db.js` with an in-memory SQLite database, so the dialect in your real `db.js` is not what the tests connect to. The file must still export a Sequelize instance.

**models/productModel.js**  
Model for the products table. The directory name is `models` (plural). Fields:

- `id` — primary key, integer, auto-increment
- `title` — string, required
- `price` — `DataTypes.DECIMAL`
- `description` — string

Set `timestamps: false`. Responses are compared to `{ id, title, price, description }` only. Default `createdAt` and `updatedAt` fields fail those tests.

**app.js**  
This file is not in the starter. Create it and export the Express application. `server.js` and the tests load `./app`.

- Call `express.json()` so POST and PUT can read a JSON body.
- Mount the products router at `/api/v1/products`.

`server.js` only starts the server. The tests import `app.js` and do not use `server.js`.

#### Routes

Handlers live in `controllers/productsController.js`. Wire them in `routes/productsRouter.js` in this order:

| Method | Path | Middleware, then handler | Success response |
| --- | --- | --- | --- |
| `POST` | `/api/v1/products` | `checkProduct`, then `createProduct` | `201`, created product **with** `id` |
| `GET` | `/api/v1/products` | `getAllProducts` | `200`, JSON array of products |
| `GET` | `/api/v1/products/:id` | `checkProductId`, then `getProductById` | `200`, one product **with** `id` |
| `PUT` | `/api/v1/products/:id` | `checkProductId`, `checkProduct`, then `updateProduct` | `200`, updated product **without** `id` |
| `DELETE` | `/api/v1/products/:id` | `checkProductId`, then `deleteProduct` | `204` |

The response body is the product or the array itself. Do not wrap it in `{ status, data }` or `{ products }`.

`GET /api/v1/products` returns:

```json
[
  { "id": 1, "title": "Product A", "price": 29.99, "description": "This is a description for Product A." }
]
```

`PUT` returns the new fields only. The row in the database still has `id`:

```json
{ "title": "Product C", "price": 34.44, "description": "Product C is a bestseller." }
```

#### Middleware

`checkProductId` runs for get-by-id, update, and delete. If no product with that id exists, respond with status `404`:

```json
{ "status": "fail", "message": "Invalid products id" }
```

`checkProduct` runs for create and update. `title` must be present and must not be an empty string. Otherwise respond with status `400`:

```json
{ "status": "fail", "message": "Title is required" }
```

Keep both message strings exactly as written. A valid body calls `next()` and does not send a response.
