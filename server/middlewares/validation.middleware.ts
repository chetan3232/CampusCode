import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

export const validateRequest = (schema: ZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = (await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      })) as any;
      
      // Update request with parsed/validated data
      if (parsed.body) req.body = parsed.body;
      if (parsed.query) req.query = parsed.query;
      if (parsed.params) req.params = parsed.params;
      
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const zodError = error as any;
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: zodError.errors.map((err: any) => ({
            field: err.path.slice(1).join(".") || err.path.join("."), // Strip top-level 'body'/'query'
            message: err.message,
          })),
        });
      }
      next(error);
    }
  };
};
