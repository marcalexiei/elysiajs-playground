# Elysia with Bun runtime

## Getting Started

## Development

To start the development server run:

```bash
bun run dev
```

Open <http://localhost:3000/> with your browser to see the result.

## TODOs

- [x] separate docs for /admin and /v1
- [ ] test multi part
- [ ] separate auth mechanism for each entry point
- [ ] ensure status code 500 on response validation error
- [ ] investigate request interceptor for documentation\
      blocked by\
  - <https://github.com/elysiajs/elysia-openapi/pull/281>
  - <https://github.com/scalar/scalar/pull/7060>
