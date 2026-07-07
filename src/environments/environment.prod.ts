// In production, nginx routes /api/{module}/ to the backend container.
// When lazy-loaded by the pivot-ui shell, the shell's nginx handles routing.
export const environment = {
  production: true,
  apiUrl: '/api/{module}',
};
