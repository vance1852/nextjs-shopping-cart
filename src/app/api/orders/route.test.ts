// Mock Next.js server environment
import { jest } from "@jest/globals";

// Mock NextRequest and NextResponse
class MockNextRequest {
  constructor(
    public url: string,
    public options: any = {},
  ) {}

  async json() {
    return JSON.parse(this.options.body);
  }
}

class MockNextResponse {
  constructor(
    public data: any,
    public init: any = {},
  ) {
    this.status = init.status || 200;
  }

  async json() {
    return this.data;
  }

  status: number;

  static json(data: any, init: any = {}) {
    return new MockNextResponse(data, init);
  }
}

// Mock the next/server module
jest.mock("next/server", () => ({
  NextRequest: MockNextRequest,
  NextResponse: MockNextResponse,
}));

// Now import the route handler after mocking
import { POST } from "./route";

describe("Orders API", () => {
  it("should calculate total amount without floating point precision errors", async () => {
    // Test case that used to fail
    const requestBody = {
      items: [
        { productId: 1, price: 0.1, quantity: 1 },
        { productId: 2, price: 0.2, quantity: 1 },
        { productId: 3, price: 0.3, quantity: 1 },
      ],
    };

    const request = new MockNextRequest("http://localhost:3000/api/orders", {
      method: "POST",
      body: JSON.stringify(requestBody),
    });

    const response = await POST(request as any);
    const data = await response.json();

    // Should be exactly 0.6, not 0.60000000000000004
    expect(data.totalAmount).toBe(0.6);
    expect(response.status).toBe(201);
  });

  it("should handle multiple quantities correctly", async () => {
    const requestBody = {
      items: [
        { productId: 1, price: 0.1, quantity: 3 },
        { productId: 2, price: 0.2, quantity: 2 },
      ],
    };

    const request = new MockNextRequest("http://localhost:3000/api/orders", {
      method: "POST",
      body: JSON.stringify(requestBody),
    });

    const response = await POST(request as any);
    const data = await response.json();

    // 0.3 + 0.4 = 0.7
    expect(data.totalAmount).toBe(0.7);
  });

  it("should return error for empty order", async () => {
    const requestBody = { items: [] };

    const request = new MockNextRequest("http://localhost:3000/api/orders", {
      method: "POST",
      body: JSON.stringify(requestBody),
    });

    const response = await POST(request as any);
    expect(response.status).toBe(400);
  });
});
