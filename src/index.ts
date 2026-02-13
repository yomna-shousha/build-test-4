export default {
  async fetch(request: Request): Promise<Response> {
    // Updated message
    return new Response("Hello from build-test-4 - updated!");
  }
};
