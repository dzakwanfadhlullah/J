FROM mcr.microsoft.com/playwright:v1.54.0-noble
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY src ./src
RUN mkdir -p /app/profiles /app/screenshots
EXPOSE 3001
CMD ["npm", "start"]
