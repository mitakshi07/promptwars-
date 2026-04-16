# Build stage
FROM node:20-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
# Copy the built output from Vite (usually dist folder) to NGINX html folder
COPY --from=builder /app/dist /usr/share/nginx/html
# Expose port 80 or the port Cloud Run expects
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
