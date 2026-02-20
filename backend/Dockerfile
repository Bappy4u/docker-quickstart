FROM node:20-alpine

WORKDIR /app

# Change ownership of the working directory to the node user
RUN chown node:node /app

# Use the non-root node user
USER node

COPY --chown=node:node package*.json ./
RUN npm install

COPY --chown=node:node . .

EXPOSE 5000

CMD ["node", "index.js"]
