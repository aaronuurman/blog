FROM node:24-bookworm
WORKDIR /src
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npm", "run", "dev-m"]
