# API reference

JSON errors use `{ "error": "..." }`. Successful results use `{ "data": ... }`. Client and staff endpoints require the signed HTTP-only session cookie unless marked public.

| Method | Path | Access | Request | Response |
|---|---|---|---|---|
| GET | `/api/photos?q=&category=&page=&limit=` | Public | Optional search/filter/page query | `{data, pagination}` |
| GET | `/api/photos/:id` | Public | Photo ID or slug | `{data: photo}` |
| POST | `/api/photos` | Admin | Photo JSON: `slug,title,category,location,year,description,image,featured` | 201 `{data: photo}` |
| PUT / PATCH | `/api/photos/:id` | Admin, Photographer | Full validated photo JSON | `{data: photo}` |
| DELETE | `/api/photos/:id` | Admin | — | `{data:{deleted:true}}` |
| POST | `/api/photos/upload` | Admin | Multipart form with `file` (JPG/PNG/WebP, max 8 MB) | 201 `{data:{url}}` |
| GET | `/api/bookings` | Admin | — | `{data: bookings}` |
| POST | `/api/bookings` | Client | `name,email,service,date,details` JSON | 201 `{data: booking}` |
| GET | `/api/bookings/:id` | Admin or owning Client | — | `{data: booking}` |
| PATCH | `/api/bookings/:id` | Admin | `{ "status": "PENDING|CONFIRMED|COMPLETED|CANCELLED" }` | `{data: booking}` |
| DELETE | `/api/bookings/:id` | Admin | — | `{data:{deleted:true}}` |
| GET | `/api/contact-messages` | Admin | — | `{data: messages}` |
| POST | `/api/contact-messages` | Client | `name,email,message` JSON | 201 `{data: message}` |
| GET | `/api/contact-messages/:id` | Admin or owning Client | — | `{data: message}` |
| DELETE | `/api/contact-messages/:id` | Admin | — | `{data:{deleted:true}}` |
| GET | `/api/favorites` | Client | — | `{data: photos}` |
| POST | `/api/favorites` | Client | `{ "photoId": "...", "action": "add|remove" }` | `{data:{saved:true|false}}` |

Invalid input returns 400, missing sessions return 401, disallowed roles return 403, missing or non-owned records return 404, and unexpected database failures return 500.
