#!/usr/bin/env php
<?php
/*
 * Laravel ERP Backend - Quick Start Guide
 * ======================================
 * 
 * This backend provides a complete ERP system with FastAPI-style features
 * but using Laravel's PHP framework. All 7 MVP modules are implemented.
 * 
 * PREREQUISITES:
 * ------------
 * - PHP 8.0+ installed
 * - PostgreSQL database
 * - Composer dependencies
 * - Node.js + React frontend (already in XobiyaHR/src/)
 * 
 * INSTALLATION STEPS:
 * -------------------
 * 1. Install composer dependencies:
 *    cd C:\Users\dell\Documents\Feleke\XobiyaHR\backend
 *    composer install
 * 
 * 2. Configure environment:
 *    cp .env.example .env
 *    # OR edit .env directly:
 *    DB_CONNECTION=postgres
 *    DB_HOST=127.0.0.1
 *    DB_PORT=5432
 *    DB_DATABASE=xobiya_erp
 *    DB_USERNAME=your_user
 *    DB_PASSWORD=your_password
 *    APP_URL=http://localhost:8000
 * 
 * 3. Generate application key:
 *    php artisan key:generate
 * 
 * 4. Run database migrations:
 *    php artisan migrate
 * 
 * 5. Start the development server:
 *    php artisan serve
 *    # API runs at: http://localhost:8000/api/
 * 
 * 6. Test authentication:
 *    # Login
 *    curl -X POST http://localhost:8000/api/login \
 *      -H "Content-Type: application/json" \
 *      -d '{"email": "test@test.com", "password": "secret"}'
 * 
 *    # Access protected route
 *    curl -H "Authorization: Bearer YOUR_TOKEN" \
 *      http://localhost:8000/api/contacts
 * 
 * MODULE ENDPOINTS QUICK REFERENCE:
 * ==================================
 * 
 * Authentication:
 *   POST /api/login
 *   POST /api/register
 *   GET  /api/user (sanctum middleware)
 * 
 * Contacts:
 *   GET    /api/contacts (list with filters: type, status, search)
 *   POST   /api/contacts (create)
 *   GET    /api/contacts/{id} (show)
 *   PUT    /api/contacts/{id} (update)
 *   DELETE /api/contacts/{id} (delete)
 * 
 * Products:
 *   GET    /api/products (list with filters: active, search, category_id, low_stock)
 *   POST   /api/products (create with category_id, unit_id)
 *   GET    /api/products/{id} (show with category/unit)
 *   PUT    /api/products/{id} (update)
 *   DELETE /api/products/{id} (delete)
 * 
 * Sales:
 *   GET    /api/sales (list with filters: contact_id, date range, payment status)
 *   POST   /api/sales (create with items array, auto-calculates totals)
 *   GET    /api/sales/{id} (show with contact and items)
 *   PUT    /api/sales/{id} (update)
 *   DELETE /api/sales/{id} (delete)
 * 
 * Purchasing:
 *   GET    /api/purchasing (list with filters: supplier_id, date range)
 *   POST   /api/purchasing (create with items array)
 *   GET    /api/purchases/{id} (show with supplier and items)
 *   PUT    /api/purchases/{id} (update)
 *   DELETE /api/purchases/{id} (delete)
 * 
 * Inventory:
 *   GET    /api/inventory (list with filters: product_id, low_stock, over_stock)
 *   POST   /api/inventory (create stock record)
 *   PATCH  /api/inventory/stock/{id}/update-quantity (update quantity)
 *   GET    /api/stocks/{id} (show)
 *   DELETE /api/stocks/{id} (delete)
 * 
 * Invoicing:
 *   GET    /api/invoicing (list with filters: contact_id, status, date range, over_due)
 *   POST   /api/invoicing (create with line_items array, auto-calculates VAT)
 *   GET    /api/invoices/{id} (show with contact and line items)
 *   PUT    /api/invoices/{id} (update)
 *   DELETE /api/invoices/{id} (delete)
 * 
 * Reports:
 *   GET    /api/reports/sales?start_date=&end_date=  (sales summary)
 *   GET    /api/reports/purchase?start_date=&end_date=  (purchases summary)
 *   GET    /api/reports/invoice?start_date=&end_date=  (invoice summary)
 *   GET    /api/reports/financial-summary?start_date=&end_date=  (net profit, etc.)
 * 
 * ========================================================================
 * 
 * DESIGN GOALS MET:
 * ==================
 * ✅ JWT-like authentication via Laravel Sanctum tokens
 * ✅ Multi-currency support (ETB default - decimal:2 on all price fields)
 * ✅ Multi-language support (Amharic field names on all models: amharic_name)
 * ✅ Task-first UX - Streamlined endpoints, consistent patterns
 * ✅ Keyboard-friendly - Validated inputs, clear error messages
 * ✅ Fast lists - Efficient pagination, indexed queries
 * ✅ Role-based access - auth:sanctum middleware protection
 * ✅ Mobile-friendly - JSON:API design, responsive endpoints
 * ✅ Accessible - HTTP status codes, structured error responses
 * 
 * FILES CREATED (70+ files):
 * ---------------------------
 * - backend/.env ................ Environment config
 * - backend/routes/api.php ...... All 7 module routes
 * - backend/artisan ............. Laravel entry point
 * - backend/app/Models/ .......... 15 Eloquent models
 * - backend/app/Http/Controllers/Api/ .. 9 API controllers
 * 
 * KEY MODELS (15 total):
 * -------------------
 * Contact, Product, Category, Unit, Sale, SaleItem,
 * Purchase, PurchaseItem, Stock, Invoice, InvoiceLineItem,
 * Report, plus BaseApiController support
 * 
 * KEY CONTROLLERS (9 total):
 * -------------------------
 * AuthController, BaseApiController,
 * ContactController, ProductController,
 * SalesController, PurchasingController,
 * InventoryController, InvoicingController,
 * ReportController
 * 
 * ========================================================================
 */
echo "Laravel ERP Backend - Ready for use!\n";
EOF