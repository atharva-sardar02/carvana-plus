# Active Context: Carvana Clone

## Current Status

**Project Phase:** Pre-Development - Planning Complete  
**Current Task:** Memory Bank Initialization  
**Last Updated:** November 19, 2025

## Current Focus

We are at the very beginning of the project. The PRD and detailed task list have been created and reviewed. The next immediate steps are:

1. **Initialize Project Repository**
   - Create Vite React TypeScript project
   - Set up folder structure
   - Configure Tailwind CSS and ShadCN UI
   - Set up testing infrastructure

2. **Configure Firebase**
   - Create Firebase project in console
   - Set up Authentication, Firestore, Storage, Hosting
   - Configure environment variables
   - Set up security rules

3. **Begin PR #1: Project Setup & Configuration**
   - Follow tasks outlined in task list
   - Establish development workflow
   - Create first commit

## Recent Changes

- ✅ Created comprehensive Product Requirements Document (PRD)
- ✅ Created detailed Development Task List with 14 PRs
- ✅ Defined complete tech stack and architecture
- ✅ Planned testing strategy with coverage goals
- ✅ Initialized Memory Bank documentation system

## Next Steps (Immediate)

### 1. Environment Setup
```bash
# Create project
npm create vite@latest carvana-clone -- --template react-ts

# Install dependencies
cd carvana-clone
npm install

# Set up Tailwind + ShadCN
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npx shadcn-ui@latest init

# Install testing
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

### 2. Firebase Project Creation
- Go to Firebase Console
- Create project: "carvana-clone"
- Enable services: Authentication, Firestore, Storage, Hosting
- Copy configuration to `.env.local`

### 3. Initial File Structure
Create folders:
- `src/components/` (ui, layout, auth, vehicles, admin, cart, home)
- `src/pages/`
- `src/lib/`
- `src/hooks/`
- `src/context/`
- `src/types/`
- `src/constants/`
- `src/data/`
- `src/test/`

### 4. Git Initialization
```bash
git init
git add .
git commit -m "Initial project setup"
git branch -M main
git remote add origin [GitHub repo URL]
git push -u origin main
```

### 5. First Feature Branch
```bash
git checkout -b feature/project-setup
# Complete PR #1 tasks
```

## Active Decisions

### Technology Choices (Confirmed)
- ✅ React 18 + TypeScript + Vite
- ✅ Tailwind CSS + ShadCN UI
- ✅ Firebase Backend (Auth, Firestore, Storage, Hosting)
- ✅ React Context API for state management
- ✅ Vitest + React Testing Library for testing
- ✅ React Router v6 for routing

### Development Approach
- **PR-based workflow:** 13 core PRs + 1 optional stretch goal
- **Test critical paths:** 70-80% coverage on business logic
- **Mobile-first:** Design for mobile, scale up
- **Incremental delivery:** Each PR is a complete feature

### Key Architectural Decisions
1. **Firebase over custom backend** - Speed of development, suitable for MVP
2. **ShadCN UI over Material-UI** - Copy-paste components, full control
3. **Context over Redux** - Sufficient for app complexity
4. **Client-side rendering** - Acceptable for demo, easier deployment

## Current Blockers

**None** - All planning complete, ready to begin development.

## Questions & Considerations

### Open Questions
1. Should we use Firebase Emulators for local development?
   - **Answer:** Yes, recommended for testing without using quota
   
2. Do we need a separate staging environment?
   - **Answer:** Not critical for MVP, Firebase Hosting supports preview channels if needed

3. Should we implement analytics from the start?
   - **Answer:** Out of scope for V1, can add later

### Considerations for Next Phase
- **Testing Setup:** Ensure test infrastructure is solid before moving fast
- **Firebase Quotas:** Monitor usage, use emulators in development
- **Component Library:** Start with essential ShadCN components, add more as needed
- **Image Assets:** Need placeholder images for development

## Development Guidelines

### Code Quality
- TypeScript strict mode enabled
- ESLint rules followed
- Meaningful component names
- Comments for complex logic only
- No console.logs in production

### Git Commit Convention
```
feat: Add feature description
fix: Fix bug description
docs: Update documentation
test: Add or update tests
refactor: Refactor code
style: Format code
chore: Update dependencies, config
```

### Testing Requirements
- Unit tests for all helper functions
- Component tests for interactive elements
- Integration tests for complete flows
- Mock Firebase operations
- Aim for 70-80% coverage on critical paths

### PR Review Checklist
- [ ] All subtasks completed
- [ ] Code follows TypeScript best practices
- [ ] Components are responsive
- [ ] Tests pass (if PR includes tests)
- [ ] No TypeScript errors
- [ ] No console errors
- [ ] Documentation updated if needed

## Resources for Current Phase

### Starter Templates
- [Vite React TypeScript](https://vitejs.dev/guide/#scaffolding-your-first-vite-project)
- [ShadCN UI Setup](https://ui.shadcn.com/docs/installation/vite)
- [Firebase Setup Guide](https://firebase.google.com/docs/web/setup)

### Reference Projects
- Carvana.com (for UI inspiration)
- ShadCN examples (for component patterns)

### Quick Reference
```bash
# Dev commands
npm run dev          # Start dev server
npm test            # Run tests
npm run build       # Production build
npm run preview     # Preview production build

# Firebase commands
firebase login
firebase init
firebase deploy
firebase emulators:start
```

## Communication

### For Interview Discussion
Be prepared to discuss:
1. Why Firebase was chosen (speed, suitable for MVP)
2. How this architecture could scale to production
3. Trade-offs between different tech choices
4. Testing strategy and coverage
5. How React frontend could integrate with C# backend
6. Security considerations (auth, Firestore rules)

### Project Talking Points
- **Full-stack demonstration** - Frontend + Backend + Database
- **Modern tooling** - Latest React patterns, Vite, TypeScript
- **Rapid development** - MVP in 16-20 hours
- **Production-ready patterns** - Security, testing, responsive design
- **Scalable architecture** - Ready for microservices integration

## Risks & Mitigation

### Risk: Firebase free tier limits
**Mitigation:** Use emulators for development, implement pagination, optimize queries

### Risk: Time constraints (16-20 hours)
**Mitigation:** Follow PR plan strictly, skip stretch goals if needed, focus on core features

### Risk: Complex authentication flows
**Mitigation:** Use Firebase Auth built-in methods, follow documentation closely

### Risk: Testing takes too long
**Mitigation:** Test only critical business logic, use mocks liberally, skip visual testing

## Success Metrics for Current Phase

- [ ] Project initialized with Vite + TypeScript
- [ ] Tailwind CSS configured and working
- [ ] ShadCN UI initialized with test components
- [ ] Firebase project created and configured
- [ ] Testing infrastructure set up
- [ ] Git repository initialized
- [ ] First commit pushed
- [ ] Development server runs without errors

---

**Next Update:** After completing PR #1 (Project Setup & Configuration)

