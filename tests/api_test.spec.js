import {test, expect} from '@playwright/test';

test("API GET request", async ({request}) => {
    const response = await request.get("https://reqres.in/api/users/2");
    expect(response.status()).toBe(200);
    const responsetext = await response.text();
    expect(responsetext).toContain("Janet");
    console.log(await response.json());
});

test("API POST request", async ({request}) => {
    const response = await request.post("https://reqres.in/api/users", {
        data: {
            name: "John",
            job: "leader"
        }
    });
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    expect(responseBody.name).toBe("John");
    expect(responseBody.job).toBe("leader");
    console.log(responseBody);
});
test("API PUT request", async ({request}) => {
    const response = await request.put("https://reqres.in/api/users/2", {
        data: {
            name: "satya",
            job: "leader"
        }
    });
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody.name).toBe("satya");
    expect(responseBody.job).toBe("leader");
    console.log(responseBody);
});
test.only("API DELETE request", async ({request}) => {
    const response = await request.delete("https://reqres.in/api/users/2");
    expect(response.status()).toBe(204);
});