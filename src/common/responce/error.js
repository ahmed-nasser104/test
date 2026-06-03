export const throwError = ({
  message = "something went wrong",
  status = 400,
  extra = undefined,
} = {}) => {
  throw new Error(message, { cause: { status, extra } });
};
export const BadRequestException = ({
  message = "Bad Request",
  status = 400,
  extra = undefined,
} = {}) => {
  return throwError({ message, status, extra });
};

export const UnauthorizedException = ({
  message = "Unauthorized",
  status = 401,
  extra = undefined,
} = {}) => {
  return throwError({ message, status, extra });
};

export const ForbiddenException = ({
  message = "Forbidden",
  status = 403,
  extra = undefined,
} = {}) => {
  return throwError({ message, status, extra });
};

export const NotFoundException = ({
  message = "Not Found",
  status = 404,
  extra = undefined,
} = {}) => {
  return throwError({ message, status, extra });
};

export const conflictException = ({
  message = "Conflict Found",
  status = 409,
  extra = undefined,
} = {}) => {
  return throwError({ message, status, extra });
};

export const catchEroor = (err, req, res, next) => {
  res.status(err.cause?.status || 500).json({
    message: err.message,
  });
};
