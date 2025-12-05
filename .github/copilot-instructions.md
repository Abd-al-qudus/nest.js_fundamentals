# NestJS Fundamentals - AI Coding Instructions

## Project Overview

**`api-fundamentals`** is a NestJS learning project demonstrating core framework concepts. It's a minimal server-side application built with TypeScript that follows NestJS architectural patterns.

- **Framework**: NestJS 11.0.1 with Express.js as the HTTP provider
- **Language**: TypeScript (ES2023 target)
- **Port**: 3000 (configurable via `PORT` env var)
- **Testing**: Jest with supertest for e2e tests

## Architecture Pattern

NestJS uses a **module-based, dependency-injection architecture**:

```
AppModule (root)
  ├─ AppController → handles HTTP requests (@Get, @Post, etc.)
  └─ AppService → business logic
```

**Key principle**: Controllers are thin routing/validation layers; Services contain the actual business logic. Always inject services into controllers via constructor.

## Developer Workflows

### Development

```bash
npm run start:dev    # Hot-reload server
npm run start:debug  # Debug mode with Inspector
npm run build        # Compile TypeScript
npm run start:prod   # Run compiled dist/main.js
```

### Testing

```bash
npm test             # Run unit tests (Jest)
npm test:watch      # Watch mode
npm test:cov        # Coverage report
npm test:e2e        # End-to-end tests (test/app.e2e-spec.ts)
```

The e2e test imports `AppModule` directly and tests the full request lifecycle using `supertest`.

### Code Quality

```bash
npm run lint         # ESLint with auto-fix
npm run format       # Prettier formatting
```

## File Structure

- `src/main.ts` - Application bootstrap (NestFactory.create, app.listen)
- `src/app.module.ts` - Root module (import controllers/providers)
- `src/app.controller.ts` - HTTP routing
- `src/app.service.ts` - Business logic
- `src/app.controller.spec.ts` - Unit tests (mocked service)
- `test/app.e2e-spec.ts` - E2E tests (real module)
- `nest-cli.json` - NestJS code generation config (sourceRoot: "src")

## Common Patterns

### Adding an Endpoint

1. Add method to `AppService`:
   ```typescript
   getUsers(): string[] {
     return ['Alice', 'Bob'];
   }
   ```

2. Add route to `AppController`:
   ```typescript
   @Get('users')
   getUsers(): string[] {
     return this.appService.getUsers();
   }
   ```

3. Test in e2e:
   ```typescript
   .get('/users')
     .expect(200)
     .expect(['Alice', 'Bob']);
   ```

### Dependency Injection

Constructor-based DI is the standard:
```typescript
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
}
```

### Modules

Register controllers & providers in `@Module()` decorator:
```typescript
@Module({
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
```

## Build Output

- TypeScript compiles to `dist/` directory
- Production entry: `dist/main.js`
- Source maps enabled (`sourceMap: true` in tsconfig.json)
- Strict type checking enabled (`strictNullChecks: true`)

## When Adding Features

1. **Add tests first** (unit test in app.controller.spec.ts, e2e in test/app.e2e-spec.ts)
2. **Implement service logic** (app.service.ts)
3. **Add route** (app.controller.ts with @Get/@Post decorators)
4. **Run npm test:e2e** to verify
5. **Lint & format** (npm run lint, npm run format)

## Important Conventions

- Services use `@Injectable()` decorator
- Controllers use `@Controller()` and HTTP method decorators (`@Get()`, `@Post()`)
- All TypeScript source in `src/`; tests in `test/` or inline `.spec.ts`
- Decorators rely on `experimentalDecorators: true` in tsconfig
- Reflect-metadata is required for dependency injection
