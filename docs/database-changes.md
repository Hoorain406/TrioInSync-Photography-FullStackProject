# MongoDB schema change history

Prisma Migrate does not support MongoDB. The required schema is `prisma/schema.prisma`; apply changes with `npm run db:push`. This file is the committed schema change log for the MongoDB assignment.

## 001 — Initial photography studio schema

- Added User, Photo, Service, Booking, and ContactMessage collections.
- Added ADMIN, PHOTOGRAPHER, and CLIENT roles.
- Added a PhotoFavorite join collection for the User-to-Photo many-to-many relation.
- Added user-to-photo, user-to-booking, user-to-message, and service-to-booking one-to-many relations.
- Added indexes/unique constraints for user email, photo slug, and service name through `db push`.

Run `npm run db:push` after editing the schema. MongoDB must run as a replica set for Prisma transactions and relation writes.
