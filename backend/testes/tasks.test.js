/* nstaller les outils de test
npm install --save-dev jest supertest
Jest : exécute les tests et vérifie les résultats.
Supertest : envoie des requêtes HTTP à notre API Express sans démarrer un serveur sur un port réel.*/

// Import Express to create a test application
const express = require("express");
const request = require("supertest");

// 1. (SIMULATE POSTGRESQL)


// We replace the real PostgreSQL database connection
// with a simulated database using Jest.
//
// This means:
// - Tests will not connect to the real PostgreSQL database.
// - No real tasks will be inserted, updated or deleted.
// - We can control the database responses in each test.

jest.mock("../src/config/db", () => ({
    query: jest.fn()
}));
// Import the mocked database connection
const pool = require("../src/config/db");
// Import the real task routes
// We want to test the actual API logic, not a simulated API.
const taskRoutes = require("../src/routes/taskRoute");

// 2. CREATE A TEST EXPRESS APPLICATION


// Create a separate Express application for testing.
// This application does not start the production server.

const app = express();

// Allow Express to read JSON request bodies
app.use(express.json());

// Connect the real task routes to the test application
// The API endpoints will start with /api/tasks
app.use("/api/tasks", taskRoutes);


// ======================================================
// 3. TEST DATA
// ======================================================

// Mock task returned by our simulated database.
// We reuse this object in several tests.

const mockTask = {
    id: 1,
    title: "Test TaskFlow",
    description: "Task created for testing",
    status: "TODO",
    priority: "MEDIUM",
    due_date: null
};

// Valid task data sent when testing the POST and PUT requests.
// These values respect the validation rules in taskRoute.js.

const validTask = {
    title: "New Task",
    description: "Test description",
    status: "TODO",
    priority: "MEDIUM",
    due_date: null
};


// ======================================================
// 4. RESET MOCKS BEFORE EACH TEST
// ======================================================

// beforeEach() runs automatically before every test.
//
// jest.clearAllMocks() clears the previous calls and
// recorded information from mocked functions.
//
// This ensures that each test starts with a clean mock history.

beforeEach(() => {
    jest.clearAllMocks();
});


// ======================================================
// 5. TEST GET /api/tasks
// ======================================================

// This section tests the endpoint responsible for
// retrieving all tasks from the database.

describe("TaskFlow API - GET /api/tasks", () => {

    test("Should return all tasks", async () => {

        // Simulate a successful database query.
        // The database returns an array containing one task.

        pool.query.mockResolvedValue({
            rows: [mockTask]
        });

        // Send an HTTP GET request to retrieve all tasks.

        const response = await request(app)
            .get("/api/tasks");

        // Verify that the API returns HTTP 200 (OK).

        expect(response.status).toBe(200);

        // Verify that the response body contains the expected tasks.

        expect(response.body).toEqual([mockTask]);

        // Verify that the database query was executed exactly once.

        expect(pool.query).toHaveBeenCalledTimes(1);
    });

});


// ======================================================
// 6. TEST GET /api/tasks/:id
// ======================================================

// This section tests retrieving one task using its ID.

describe("TaskFlow API - GET /api/tasks/:id", () => {

    test("Should return a task by ID", async () => {

        // Simulate finding a task with ID = 1 in the database.

        pool.query.mockResolvedValue({
            rows: [mockTask]
        });

        // Send a GET request to retrieve task number 1.

        const response = await request(app)
            .get("/api/tasks/1");

        // Verify that the API returns HTTP 200 (OK).

        expect(response.status).toBe(200);

        // Verify that the returned task matches our test data.

        expect(response.body).toEqual(mockTask);
    });


    test("Should reject an invalid ID", async () => {

        // Send an invalid ID instead of a valid numeric ID.

        const response = await request(app)
            .get("/api/tasks/abc");

        // The API should return HTTP 400 (Bad Request).

        expect(response.status).toBe(400);

        // Verify the validation error message.

        expect(response.body.message).toBe("Invalid task ID.");

        // The database should not be called
        // because the ID is rejected before querying PostgreSQL.

        expect(pool.query).not.toHaveBeenCalled();
    });


    test("Should return 404 if task does not exist", async () => {

        // Simulate a successful query that returns no matching task.

        pool.query.mockResolvedValue({
            rows: []
        });

        // Request a task that does not exist.

        const response = await request(app)
            .get("/api/tasks/999");

        // The API should return HTTP 404 (Not Found).

        expect(response.status).toBe(404);

        // Verify the corresponding error message.

        expect(response.body.message).toBe("Task not found.");
    });

});


// ======================================================
// 7. TEST POST /api/tasks
// ======================================================

// This section tests creating a new task.

describe("TaskFlow API - POST /api/tasks", () => {

    test("Should create a new task", async () => {

        // Simulate a successful INSERT query.
        // PostgreSQL returns the newly created task.

        pool.query.mockResolvedValue({
            rows: [{ ...mockTask, title: "New Task" }]
        });

        // Send a POST request with valid task data.

        const response = await request(app)
            .post("/api/tasks")
            .send(validTask);

        // HTTP 201 means that a resource was successfully created.

        expect(response.status).toBe(201);

        // Verify that the created task has the expected title.

        expect(response.body.title).toBe("New Task");
    });


    test("Should reject an empty title", async () => {

        // Create invalid data by replacing the title
        // with whitespace only.

        const response = await request(app)
            .post("/api/tasks")
            .send({
                ...validTask,
                title: " "
            });

        // The API should return HTTP 400.

        expect(response.status).toBe(400);

        // Verify the validation message.

        expect(response.body.message).toBe(
            "Task title is required."
        );

        // No database query should be executed
        // because the request data is invalid.

        expect(pool.query).not.toHaveBeenCalled();
    });


    test("Should reject an invalid status", async () => {

        // Send a task with a status not allowed by the API.
        // Valid values are TODO, IN_PROGRESS and DONE.

        const response = await request(app)
            .post("/api/tasks")
            .send({
                ...validTask,
                status: "INVALID"
            });

        // The API should reject the request with HTTP 400.

        expect(response.status).toBe(400);

        // Verify the validation message.

        expect(response.body.message).toBe(
            "Invalid task status."
        );
    });


    test("Should reject an invalid priority", async () => {

        // Send a task with an unsupported priority.
        // Valid values are LOW, MEDIUM and HIGH.

        const response = await request(app)
            .post("/api/tasks")
            .send({
                ...validTask,
                priority: "URGENT"
            });

        // The API should return HTTP 400.

        expect(response.status).toBe(400);

        // Verify the validation message.

        expect(response.body.message).toBe(
            "Invalid task priority."
        );
    });


    test("Should reject an invalid due date", async () => {

        // Send an impossible date.
        // The expected date format is YYYY-MM-DD.

        const response = await request(app)
            .post("/api/tasks")
            .send({
                ...validTask,
                due_date: "2026-15-40"
            });

        // The API should return HTTP 400.

        expect(response.status).toBe(400);

        // Verify that the error message mentions the invalid date.

        expect(response.body.message).toContain(
            "Invalid due date."
        );
    });

});


// ======================================================
// 8. TEST PUT /api/tasks/:id
// ======================================================

// This section tests updating an existing task.

describe("TaskFlow API - PUT /api/tasks/:id", () => {

    test("Should update an existing task", async () => {

        // Simulate a successful UPDATE query.
        // The database returns the modified task.

        pool.query.mockResolvedValue({
            rows: [{
                ...mockTask,
                title: "Updated Task",
                status: "DONE"
            }]
        });

        // Send a PUT request to update task number 1.

        const response = await request(app)
            .put("/api/tasks/1")
            .send({
                ...validTask,
                title: "Updated Task",
                status: "DONE"
            });

        // Verify that the API returns HTTP 200.

        expect(response.status).toBe(200);

        // Verify that the task title has been updated.

        expect(response.body.title).toBe("Updated Task");

        // Verify that the task status has also been updated.

        expect(response.body.status).toBe("DONE");
    });


    test("Should return 404 when updating a missing task", async () => {

        // Simulate an UPDATE query that does not find any task.

        pool.query.mockResolvedValue({
            rows: []
        });

        // Try to update a task that does not exist.

        const response = await request(app)
            .put("/api/tasks/999")
            .send(validTask);

        // The API should return HTTP 404.

        expect(response.status).toBe(404);

        // Verify the error message.

        expect(response.body.message).toBe("Task not found.");
    });

});


// ======================================================
// 9. TEST DELETE /api/tasks/:id
// ======================================================

// This section tests deleting tasks from the database.

describe("TaskFlow API - DELETE /api/tasks/:id", () => {

    test("Should delete an existing task", async () => {

        // Simulate a successful DELETE query.
        // PostgreSQL returns the deleted task.

        pool.query.mockResolvedValue({
            rows: [mockTask]
        });

        // Send a DELETE request for task number 1.

        const response = await request(app)
            .delete("/api/tasks/1");

        // Verify that the API returns HTTP 200.

        expect(response.status).toBe(200);

        // Verify the success message.

        expect(response.body.message).toBe(
            "Task deleted successfully."
        );

        // Verify that the response contains the deleted task.

        expect(response.body.task).toEqual(mockTask);
    });


    test("Should return 404 when deleting a missing task", async () => {

        // Simulate a DELETE query that finds no task.

        pool.query.mockResolvedValue({
            rows: []
        });

        // Try to delete a task that does not exist.

        const response = await request(app)
            .delete("/api/tasks/999");

        // The API should return HTTP 404.

        expect(response.status).toBe(404);

        // Verify the error message.

        expect(response.body.message).toBe("Task not found.");
    });


    test("Should reject an invalid ID", async () => {

        // Send a DELETE request with a non-numeric ID.

        const response = await request(app)
            .delete("/api/tasks/abc");

        // The API should return HTTP 400.

        expect(response.status).toBe(400);

        // Verify the validation message.

        expect(response.body.message).toBe("Invalid task ID.");
    });

});
