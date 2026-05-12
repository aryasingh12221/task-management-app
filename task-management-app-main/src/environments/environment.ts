export const environment = {
  production: false,
  apiUrl:
    window.location.hostname === 'localhost'
      ? 'http://localhost:3000/api'
      : 'task-management-app-production-129f.up.railway.app/api',
  trackingApiUrl: 'https://visitor-tracking-api.vercel.app/api/visit',
};
