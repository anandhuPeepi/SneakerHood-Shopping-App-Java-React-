# Build React
FROM node:22-bookworm-slim AS frontend
WORKDIR /app
COPY Frontend/package*.json ./
RUN npm ci
COPY Frontend/ ./
RUN npm run build

# Package Spring Boot with the React build
FROM maven:3.10.2-eclipse-temurin-21 AS backend
WORKDIR /app/Backend
COPY Backend/pom.xml ./
COPY Backend/src/ ./src/
COPY --from=frontend /app/dist /app/Frontend/dist
RUN mvn -B -DskipTests package

# Run the finished app
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=backend /app/Backend/target/ShoppingApp-0.0.1-SNAPSHOT.jar app.jar
CMD ["java", "-jar", "app.jar"]