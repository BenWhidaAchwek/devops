
# Image de base Node.js
FROM node:22-alpine

# Dossier de travail
WORKDIR /usr/src/app/taskflow

# Copier les fichiers de configuration
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le code du backend
COPY . .

# Mode production
ENV NODE_ENV=production

# Port du backend
EXPOSE 3000

# Lancer le serveur
CMD ["npm", "start"]


