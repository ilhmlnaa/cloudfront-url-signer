module.exports = {
  apps: [
    {
      name: "backend",
      script: "apps/backend/dist/main.js",
      instances: 1,
      env: {
        PORT: 4000,
      },
    },
    {
      name: "web",
      script: "apps/web/server.js",
      instances: 1,
      env: {
        PORT: 3000,
      },
    },
  ],
};
