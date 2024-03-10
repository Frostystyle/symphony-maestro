#!/bin/bash
# Bun App Installation Script
#
# Server Files: /mnt/server
echo -e "Updating from apt"
apt update

echo -e "Installing os dependencies"
apt install -y git curl jq file unzip make gcc g++ python python-dev libtool

echo -e "Creating keys folder"
mkdir -p /mnt/keys

echo -e "Creating key"
echo ${DEPLOY_KEY} | base64 -d > /mnt/keys/deploy_key
chmod 600 /mnt/keys/deploy_key

echo -e "Creating server folder"
mkdir -p /mnt/server
cd /mnt/server

echo -e "Cloning repo into server folder"
GIT_SSH_COMMAND="ssh -i /mnt/keys/deploy_key -o IdentitiesOnly=yes -o StrictHostKeyChecking=no" git clone ${GIT_ADDRESS} .

echo -e "Moving deploy key to server folder"
mv /mnt/keys/deploy_key /mnt/server/deploy_key
chmod 600 /mnt/server/deploy_key
rm -rf /mnt/keys

echo -e "Installing bot dependencies"
bun install --production

## install end
echo -e "-----------------------------------------"
echo -e "Installation completed..."
echo -e "-----------------------------------------"