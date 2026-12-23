# Umoja Community — MongoDB Core Design

## Architecture
NestJS controllers validate HTTP input with DTOs and delegate business logic to services. Mongoose schemas define persisted MongoDB documents. `UsersModule` owns user registration and retrieval. `CommunitiesModule` owns communities and memberships.

## Data models
- **User:** `fullName`, unique `email`, embedded `profile` document, and `skills` string array. Passwords are deliberately excluded until the authentication phase.
- **Community:** `name`, `description`, `type`, unique generated `slug`, and `createdBy` ObjectId reference. A MongoDB text index covers name and description.
- **Membership:** references `User` and `Community`, stores role, and has a unique compound index on `{ communityId, userId }`.

## Main flows
1. A user is created through `POST /api/users`.
2. A community creator supplies `userId` temporarily in the request body. The service verifies the user, creates the community, and creates an `admin` membership for that creator.
3. A member joins with `POST /api/communities/:id/members` and `{ userId }`. The service verifies both references and creates a `member` membership.
4. Duplicate keys are translated to HTTP 409. Invalid path ObjectIds are rejected with HTTP 400.

## Authentication transition
The current assignment accepts `userId` in request bodies as a temporary acting-user mechanism. When sign-in is introduced, this field should be removed from the DTOs and the authenticated user's ID should be taken from the request/session token instead.
