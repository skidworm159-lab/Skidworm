# 1. Usamos una imagen oficial y ligera de Node.js
FROM node:18-alpine

# 2. Creamos la carpeta de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiamos todos tus archivos (JS, HTML, CSS) al contenedor
COPY . .

# 4. Exponemos el puerto 3001, que es el que definiste en tu index.js
EXPOSE 3001

# 5. El comando para iniciar tu servidor
CMD ["node", "index.js"]