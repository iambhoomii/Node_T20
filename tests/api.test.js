const request = require("supertest");
const app = require("../server");

require("dotenv").config();
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

describe("Task20 API Integration Tests", () => {

    test("GET /api/data should require API key", async () => {

        const response = await request(app)
            .get("/api/data");

        expect(response.statusCode).toBe(401);

        expect(response.body.message)
            .toBe("API key is required");
    });


    test("GET /api/data should return data with valid API key", async () => {

        const response = await request(app)
            .get("/api/data")
            .set("x-api-key", process.env.API_KEY);

        expect(response.statusCode).toBe(200);

        expect(response.body.success)
            .toBe(true);

        expect(response.body.data.status)
            .toBe("Secure");
    });
    
    test("GET /api/data should reject invalid API key", async () => {

    const response = await request(app)
        .get("/api/data")
        .set("x-api-key", "wrong-key");

    expect(response.statusCode).toBe(401);

    expect(response.body.message)
    .toBe("Unauthorized");
});

});