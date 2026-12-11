## Why it exists

I switch between a lot of projects. Every one had its own mix of terminal tabs, docker-compose files, Makefiles and .env files, and coming back to one after a few months meant rediscovering how to start it.

Zapper puts the whole local stack in one file. zap up starts everything, logs keep running in the background, and each service only sees the env vars it needs.

## What it does

- Processes, containers, env vars and tasks in one zap.yaml
- zap up starts the whole stack, zap down stops it
- Detached logs that survive a crashed terminal
- Editor extension to run services and read logs
