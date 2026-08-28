import { validationResult } from "express-validator";

export function validateRequest(request, response, next) {
  const errors = validationResult(request);
  if (!errors.isEmpty()) {
    return response.status(422).json({
      message: "Please correct the submitted information",
      errors: errors.array().map(({ path, msg }) => ({ field: path, message: msg })),
    });
  }
  return next();
}

export function blockMongoOperators(request, response, next) {
  const hasUnsafeKey = (value) => {
    if (!value || typeof value !== "object") return false;
    return Object.entries(value).some(([key, nested]) =>
      key.startsWith("$") || key.includes(".") || hasUnsafeKey(nested),
    );
  };

  if (hasUnsafeKey(request.body) || hasUnsafeKey(request.query)) {
    return response.status(400).json({ message: "Invalid request payload" });
  }
  return next();
}
