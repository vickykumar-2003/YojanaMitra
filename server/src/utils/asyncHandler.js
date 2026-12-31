/**
 * Wrap async Express handlers and forward rejected promises to error middleware.
 * @param {Function} fn
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
