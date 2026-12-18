module.exports = {
  apps: [
    {
      name: 'patterns_mosuk_ru',
      cwd: __dirname,
      script: 'npm',
      args: 'start',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_restarts: 15,
      min_uptime: '10s',
      restart_delay: 3000,
      kill_timeout: 5000,
      listen_timeout: 10000,
      max_memory_restart: '2G',
      env: {
        NODE_ENV: 'production',
      },
      merge_logs: true,
      time: true,
    },
  ],
};
