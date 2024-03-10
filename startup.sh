#!/bin/bash

echo -e "Pulling latest version of bot"
GIT_SSH_COMMAND="ssh -i deploy_key -o IdentitiesOnly=yes -o StrictHostKeyChecking=no" git pull

echo -e "Running bun install"
bun install

echo -e "Starting bot..."
bun run start