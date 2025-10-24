# CK Next.js Template

A Next.js template with disaster and weather features that can be used to quickly scaffold new projects.

## Publishing to npm

1. **Login to npm** (if not already logged in):

   ```bash
   npm login
   ```

2. **Publish the package**:

   ```bash
   npm publish
   ```

3. **Test the published package**:
   ```bash
   npx ck-next-template my-app
   ```

## Using the Template

Once published, anyone can create a new project using:

```bash
npx ck-next-template my-app
```

This will:

- Create a new directory called `my-app`
- Copy all template files
- Install dependencies
- Set up the project with the correct package.json

## Development

To work on the template locally:

```bash
npm run dev
```

## Project Structure

```
src/
├── app/                 # Next.js app directory
├── features/           # Feature-based modules
│   ├── disasters/      # Disaster management features
│   └── weather/        # Weather-related features
└── shared/            # Shared components and utilities
```

## Technologies Used

- **Next.js 16** with App Router
- **React 19** with TypeScript
- **Mantine UI** components
- **TanStack Query** for data fetching
- **Tailwind CSS** for styling
