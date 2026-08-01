FROM archlinux:latest

# Update package dan install Node.js
RUN pacman -Syu --noconfirm && \
    pacman -S --noconfirm \
        nodejs \
        npm \
        git \
        bash && \
    pacman -Scc --noconfirm

# Working directory
WORKDIR /app

# Copy package terlebih dahulu agar cache Docker optimal
COPY package*.json ./

# Install dependency
RUN npm install

# Copy seluruh source code
COPY . .

# Expose port Vite
EXPOSE 5173

# Jalankan Vite agar bisa diakses dari luar container
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]