
# Étape 1 : construire React
FROM node:22-alpine AS build

WORKDIR /usr/src/app/taskflow

# Copier les dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le code React
COPY . .

# Construire l'application
RUN npm run build

# Étape 2 : utiliser Nginx
FROM nginx:alpine

# Copier le résultat du build
COPY --from=build /usr/src/app/taskflow/dist /usr/share/nginx/html

# Port du frontend
EXPOSE 80

# Démarrer Nginx
CMD ["nginx", "-g", "daemon off;"]
