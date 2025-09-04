#!/bin/bash

# Navegamos al directorio del proyecto
cd /app/repo

# Instalamos las dependencias
bun install

# Iniciamos la aplicación en modo desarrollo
bun run dev:website