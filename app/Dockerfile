FROM node:20-alpine
ENV NODE_ENV production
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
USER node
EXPOSE 1160
CMD ["npm", "start"]