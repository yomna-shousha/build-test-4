// Broken code with missing dependencies
import { z } from "zod";
import _ from "lodash";

export default {
  async fetch(request: Request): Promise<Response> {
    const schema = z.object({ name: z.string() });
    const data = _.merge({}, { message: "This will fail!" });
    return new Response(JSON.stringify(data));
  }
};
