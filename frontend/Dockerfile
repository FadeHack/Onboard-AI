# frontend/Dockerfile
FROM node:20-alpine

WORKDIR /app

# This will be created when you initialize the React app
COPY package.json .
RUN npm install

COPY . .

# This command will be run by the vite cli
CMD ["npm", "run", "dev", "--", "--host"]