# Use a lightweight Debian-based Python image
FROM python:3.11-slim

# Install Node.js (v20) and necessary build tools
RUN apt-get update && apt-get install -y \
    curl \
    gnupg \
    && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Set up a new user named "user" with user ID 1000 (Mandatory for HF Spaces)
RUN useradd -m -u 1000 user
USER user
ENV HOME=/home/user \
    PATH=/home/user/.local/bin:$PATH

# Set the working directory to the user's home
WORKDIR $HOME/app

# Copy dependency manifests first to cache them and speed up future rebuilds
COPY --chown=user python-worker/requirements.txt $HOME/app/python-worker/
COPY --chown=user node-gateway/package.json $HOME/app/node-gateway/

# Install Python dependencies
RUN pip install --no-cache-dir -r $HOME/app/python-worker/requirements.txt

# Install Node.js dependencies
RUN cd $HOME/app/node-gateway && npm install

# Copy the rest of your application code into the container
COPY --chown=user . $HOME/app/

# Make the startup script executable
RUN chmod +x $HOME/app/start.sh

# Expose the mandatory Hugging Face port
EXPOSE 7860

# Define the master execution script
CMD ["./start.sh"]