import {z} from "zod";

const pageSchema = z.object({
    page: z.coerce.number().int().min(1),
    limit: z.coerce.number().int().min(1).max(50)
});

export default pageSchema;