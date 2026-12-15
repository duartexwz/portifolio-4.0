# =============================================================================
# Estágio 1: Build da aplicação (React + Vite)
# =============================================================================
FROM node:20-alpine AS builder

WORKDIR /app

# Instala dependências (cópia dos arquivos de lock primeiro para cache de layer)
COPY package.json package-lock.json ./
RUN npm ci

# Copia o restante do código-fonte
COPY . .

# Variáveis de ambiente necessárias em build time (VITE_*)
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ARG VITE_GA_MEASUREMENT_ID

ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_ANON_KEY=$VITE_SUPABASE_ANON_KEY
ENV VITE_GA_MEASUREMENT_ID=$VITE_GA_MEASUREMENT_ID

# Gera o build de produção
RUN npm run build

# =============================================================================
# Estágio 2: Produção (Nginx para servir os arquivos estáticos)
# =============================================================================
FROM nginx:stable-alpine AS production

WORKDIR /usr/share/nginx/html

# Remove o conteúdo padrão do nginx
RUN rm -rf ./*

# Copia os arquivos gerados pelo build do estágio anterior
COPY --from=builder /app/dist ./

# Copia a configuração customizada do nginx (suporte a rotas SPA)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expõe a porta 80
EXPOSE 80

# Inicia o nginx em primeiro plano
CMD ["nginx", "-g", "daemon off;"]
