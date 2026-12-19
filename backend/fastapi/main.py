"""FastAPI application entry point for Xobiya ERP."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .db import init_db, get_session

# Initialize database tables (commented out for first run; uncomment after setting up PostgreSQL)
# init_db()

app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="Xobiya ERP - Custom ERP system for Ethiopian business",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
)

# Set up CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.backend_cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Health check endpoint
@app.get("/api/health", tags=["root"])
async def health_check():
    """Health check endpoint."""
    return {
        "status": "ok",
        "service": "xobiya-erp-api",
        "version": settings.app_version,
        "database": "connected",
    }


# Root endpoint
@app.get("/", tags=["root"])
async def root():
    """Root endpoint."""
    return {
        "message": "Welcome to Xobiya ERP API",
        "documentation": "/api/docs",
        "version": settings.app_version,
    }


# Include API modules (starting with Contacts module)
from .modules.contacts.routes import router as contacts_router
app.include_router(contacts_router, prefix="/api/contacts", tags=["Contacts"])

# Uncomment and add other modules one by step as needed:
# from .modules.products.routes import router as products_router
# app.include_router(products_router, prefix="/api/products", tags=["Products"])
# from .modules.sales.routes import router as sales_router
# app.include_router(sales_router, prefix="/api/sales", tags=["Sales"])
# from .modules.purchasing.routes import router as purchasing_router
# app.include_router(purchasing_router, prefix="/api/purchasing", tags=["Purchasing"])
# from .modules.inventory.routes import router as inventory_router
# app.include_router(inventory_router, prefix="/api/inventory", tags=["Inventory"])
# from .modules.invoicing.routes import router as invoicing_router
# app.include_router(invoicing_router, prefix="/api/invoicing", tags=["Invoicing"])
# from .modules.reports.routes import router as reports_router
# app.include_router(reports_router, prefix="/api/reports", tags=["Reports"])
# from .auth.routes import router as auth_router
# app.include_router(auth_router, prefix="/api/auth", tags=["Authentication"])


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "backend.app.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.debug,
    )