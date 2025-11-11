FROM node:25-alpine3.21

WORKDIR /app

# Copy dependency files first
COPY package*.json ./

RUN npm install

# Copy source folder
COPY src/ ./src/

EXPOSE 3000

CMD ["node", "src/server.js"]
