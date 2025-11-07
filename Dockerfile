FROM node:20-alpine

# Instalar dependencias del sistema
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Copiar archivos de dependencias
COPY package.json package-lock.json* ./

# Instalar dependencias
RUN npm ci

# Copiar código fuente
COPY . .

# Construir aplicación
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# Exponer puerto
EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Comando para ejecutar
CMD ["npm", "start"]