# AdMoai Frontend - Design Notes (POSTMORTEM)

**Development Period**: November 6, 2025 (18:00 - 22:30)  
**Tech Stack**: Next.js 16, React 19, TypeScript, TanStack Query, shadcn/ui

## Key Architecture Decisions

**State Management**: Chose TanStack Query over Redux for server-state focus, built-in caching, and optimistic updates with minimal boilerplate.

**UI Framework**: Selected shadcn/ui + Tailwind for full customization control, better TypeScript integration, and smaller bundle size compared to Material-UI.

**Forms**: Used react-hook-form + zod for performance (uncontrolled components), runtime type safety, and excellent validation UX.

## Risks Identified

### 1. TTL Drift & Time Synchronization
**Risk**: Client-server time differences causing UI inconsistencies with ad expiration  
**Impact**: Users might see expired ads as active or vice versa  
**Mitigation**: Server-side TTL validation as source of truth, regular cache invalidation, client display as informational only

### 2. Concurrency Issues
**Risk**: Race conditions with rapid user interactions (multiple clicks on deactivate)  
**Impact**: Inconsistent state, duplicate requests, UI showing wrong status  
**Mitigation**: TanStack Query request deduplication, button disabling during mutations, automatic rollback on errors

### 3. Performance Degradation
**Risk**: Client-side filtering breaks down with large datasets (1000+ ads)  
**Impact**: Slow rendering, memory issues, poor UX  
**Current Limit**: ~100-200 ads perform well  
**Future Need**: Server-side pagination, virtual scrolling, or search indexing

### 4. Network Resilience
**Risk**: Poor connectivity causing failed operations and user frustration  
**Mitigation**: Automatic retry logic, optimistic UI for immediate feedback, clear error states with retry options

## Production Readiness Plan

### Immediate (Week 1)
- **Monitoring**: Add Sentry for error tracking, Core Web Vitals monitoring
- **Security**: Implement CSP headers, rate limiting, input sanitization
- **Performance**: Add bundle analysis, lazy loading for non-critical components
- **Testing**: Basic smoke tests for critical paths

### Short-term (1-2 months)
- **Scalability**: Implement server-side pagination, virtual scrolling for large lists  
- **Real-time**: WebSocket integration for live ad status updates
- **Analytics**: User interaction tracking, conversion metrics
- **Advanced Features**: Bulk operations, enhanced filtering, search

### Architecture Considerations
- **Caching Strategy**: 1-minute stale time for list data, aggressive caching for static assets
- **Error Boundaries**: Granular error isolation to prevent full page crashes  
- **Type Safety**: Runtime validation with zod schemas for API responses
- **Database Concerns**: Need indexes on placement + status for filtering performance

The current implementation is production-ready for MVP with proper error handling, responsive design, and type safety, but requires the above enhancements for scale.