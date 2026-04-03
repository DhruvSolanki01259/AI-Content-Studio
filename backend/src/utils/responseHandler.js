export const errorHandler = (res, errorCode, errorMessage) => {
  res.status(errorCode).json({
    success: false,
    error: true,
    message: errorMessage,
    status: errorCode,
  });
  return;
};

export const successHandler = (
  res,
  successCode,
  successMessage,
  user,
  token,
) => {
  let safeUser = null;
  if (user) {
    const rawUser = user._doc || user;
    const { password, ...rest } = rawUser;
    safeUser = rest;
  }

  res.status(successCode).json({
    success: true,
    error: false,
    status: successCode,
    message: successMessage,
    user: safeUser,
    token,
  });

  return;
};

export const serverError = (res, errorCode, errorMessage) => {
  const message = errorMessage || "Internal Server Error.";
  const status = errorCode || 500;

  res.status(status).json({
    success: false,
    error: true,
    status,
    message,
  });

  return;
};
