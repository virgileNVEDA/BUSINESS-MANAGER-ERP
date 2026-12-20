FROM oven/bun:1.3
WORKDIR /app
COPY --chown=bun:bun server.mjs ./server.mjs
USER bun
ENV NODE_ENV=production
EXPOSE 8080
CMD ["bun", "run", "server.mjs"]
