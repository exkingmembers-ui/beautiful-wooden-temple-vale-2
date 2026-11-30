#!/bin/bash
cd "$(dirname "$0")"
[ -d node_modules ] || npm install
export ADMIN_PASSWORD=admin123
(sleep 2; open http://localhost:3000) &
echo "Dukaan: http://localhost:3000   Admin: http://localhost:3000/admin   Password: admin123"
node server.js
