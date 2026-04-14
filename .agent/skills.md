# Food Delivery DZ - Skills & Architecture

## 1. API Endpoints (Express Backend)

| Method | Path | Request Body | Response | Required Role |
|---|---|---|---|---|
| GET | `/api/health` | None | `{ status: "ok" }` | Public |
| POST | `/api/webhooks/n8n/order-status` | `{ orderId, status }` | `{ success: true }` | n8n Webhook |

*(Note: Most data operations are handled directly via Firebase Client SDKs rather than Express API routes to leverage real-time capabilities and offline support.)*

## 2. Database Tables (Firestore Collections)

| Collection | Document ID | Fields | RLS Policy (Firestore Rules) |
|---|---|---|---|
| `users` | `userId` (Auth UID) | `email`, `full_name`, `phone`, `role`, `is_active`, `created_at` | Read: Owner/Admin. Write: Owner/Admin. |
| `users/{userId}/addresses` | Auto-generated | `customer_id`, `full_name`, `phone`, `address`, `wilaya`, `latitude`, `longitude`, `is_default` | Read/Write: Owner/Admin. |
| `restaurants` | Auto-generated | `owner_id`, `name`, `slug`, `banner_url`, `logo_url`, `whatsapp_number`, `cuisine_type`, `rating`, `delivery_time`, `delivery_fee`, `min_order`, `is_active` | Read: Public. Write: Admin/Owner. |
| `restaurants/{id}/categories` | Auto-generated | `restaurant_id`, `name`, `display_order` | Read: Public. Write: Admin/Owner. |
| `restaurants/{id}/items` | Auto-generated | `restaurant_id`, `category_id`, `name`, `description`, `price`, `image_url`, `is_available`, `preparation_time` | Read: Public. Write: Admin/Owner. |
| `orders` | Auto-generated | `order_code`, `customer_id`, `restaurant_id`, `address_id`, `items`, `subtotal`, `discount_applied`, `delivery_fee`, `total`, `status`, `payment_method`, `payment_status`, `delivery_latitude`, `delivery_longitude`, `created_at`, `updated_at` | Read: Customer/Restaurant/Admin. Write: Customer (create), Restaurant/Admin (update). |
| `orders/{id}/receipts` | Auto-generated | `order_id`, `receipt_url`, `uploaded_at`, `verified_by`, `verified_at`, `status` | Read: Customer/Restaurant/Admin. Write: Customer (create), Restaurant/Admin (update). |
| `blog_posts` | Auto-generated | `title`, `slug`, `content`, `seo_description`, `featured_image`, `published_at`, `is_published` | Read: Public (if published)/Admin. Write: Admin. |
| `hero_slides` | Auto-generated | `media_url`, `media_type`, `text_ar`, `text_fr`, `text_en`, `display_order`, `is_active` | Read: Public (if active)/Admin. Write: Admin. |
| `blocked_phones` | Auto-generated | `phone`, `reason`, `blocked_at` | Read/Write: Admin. |

## 3. n8n Workflows (Planned)

1. **New Order Notification**
   - **Trigger**: Webhook from Firebase Cloud Function (or Express API) on new document in `orders` collection.
   - **Action**: Send WhatsApp message to Restaurant via Meta Cloud API with interactive buttons (Confirm, Prepare, Ready).
2. **Order Status Update**
   - **Trigger**: Webhook from WhatsApp (when restaurant clicks a button).
   - **Action**: Update `orders` document status in Firestore via API, send WhatsApp notification to Customer.
3. **Baridimob Receipt Verification**
   - **Trigger**: New document in `orders/{id}/receipts`.
   - **Action**: Send receipt image to Restaurant WhatsApp with Confirm/Reject buttons.

## 4. WhatsApp Message Templates (Planned)

1. **New Order (To Restaurant)**
   - Type: Interactive (Buttons)
   - Variables: `{{order_code}}`, `{{customer_name}}`, `{{items}}`, `{{total}}`
   - Buttons: `Confirm`, `Reject`
2. **Order Status (To Customer)**
   - Type: Text
   - Variables: `{{order_code}}`, `{{status}}`
3. **Delivery PIN (To Customer)**
   - Type: Text
   - Variables: `{{pin_code}}`

## 5. Supabase Realtime Subscriptions (Adapted to Firestore onSnapshot)

1. **Customer Order Tracking**
   - Collection: `orders`
   - Query: `where("customer_id", "==", currentUser.uid)`
   - Event: Listen for changes to `status` field.
2. **Restaurant Dashboard**
   - Collection: `orders`
   - Query: `where("restaurant_id", "==", currentRestaurant.id)`
   - Event: Listen for new orders and status updates.

## 6. React Components

| Path | Props | State | Dependencies |
|---|---|---|---|
| `/src/components/layouts/MainLayout.tsx` | None | `user` | `react-router-dom`, `lucide-react`, `firebase/auth` |
| `/src/pages/HomePage.tsx` | None | None | `lucide-react`, `react-router-dom` |
| `/src/pages/RestaurantsPage.tsx` | None | None | None |
| `/src/pages/RestaurantDetailPage.tsx` | None | None | `react-router-dom` |
| `/src/pages/CartPage.tsx` | None | None | None |
| `/src/pages/CheckoutPage.tsx` | None | None | None |
| `/src/pages/DashboardPage.tsx` | None | None | None |
| `/src/pages/AdminDashboardPage.tsx` | None | None | None |
| `/src/pages/RestaurantDashboardPage.tsx` | None | None | None |
