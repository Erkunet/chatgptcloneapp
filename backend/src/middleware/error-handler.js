export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = Number(err.status) || 500;
  return res.status(err.status || 500).json({
    success: false,
    message: status >= 500 ? 'The request could not be completed.' : (err.message || 'Invalid request.'),
  });
};
