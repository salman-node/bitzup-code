module.exports = {
    apps: [
      {
        name: "zookeeper",
        script: "./bin/zookeeper-server-start.sh",
        args: "./config/zookeeper.properties",
        cwd: "/opt/kafka",
        autorestart: true,
      },
      {
        name: "kafka",
        script: "./bin/kafka-server-start.sh",
        args: "./config/server.properties",
        cwd: "/opt/kafka",
        autorestart: true,
      },
    ]
  }
  