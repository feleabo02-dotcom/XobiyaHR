"""API routes for Xobiya ERP Products module."""

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from ...db import get_db
from .Models import Product, ProductCategory, ProductUnit
from ..products.schemas import (
    ProductCategoryCreate,
    ProductCategoryUpdate,
    ProductCategoryResponse,
    ProductUnitCreate,
    ProductUnitUpdate,
    ProductUnitResponse,
    ProductCreate,
    ProductUpdate,
    ProductResponse,
    ProductSearch,
)


router = APIRouter(prefix="/products", tags=["Products"])


# --- Product Category endpoints ---

@router.get("/categories", response_model=List[ProductCategoryResponse])
async def list_product_categories(
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(100, ge=1, le=500, description="Maximum records to return"),
    is_active: Optional[bool] = Query(None, description="Filter by active status"),
    db: Session = Depends(get_db),
):
    """List product categories with optional filtering."""
    from ..models.products import ProductCategory
    
    query = db.query(ProductCategory)
    
    if is_active is not None:
        query = query.filter(ProductCategory.is_active == is_active)
    
    return query.offset(skip).limit(limit).all()


@router.post("/categories", response_model=ProductCategoryResponse, status_code=201)
async def create_product_category(
    category: ProductCategoryCreate,
    db: Session = Depends(get_db),
):
    """Create a new product category."""
    from ..models.products import ProductCategory
    
    # Check if category name already exists
    existing = db.query(ProductCategory).filter(ProductCategory.name == category.name).first()
    if existing:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Product category '{category.name}' already exists",
        )
    
    db_category = ProductCategory(
        name=category.name,
        amharic_name=category.amharic_name,
        description=category.description,
        is_active=category.is_active,
    )
    db.add(db_category)
    db.commit()
    db.refresh(db_category)
    return db_category


@router.get("/categories/{category_id}", response_model=ProductCategoryResponse)
async def get_product_category(
    category_id: int,
    db: Session = Depends(get_db),
):
    """Get a single product category by ID."""
    from ..models.products import ProductCategory
    
    db_category = db.get(ProductCategory, category_id)
    if not db_category:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product category not found",
        )
    return db_category


@router.put("/categories/{category_id}", response_model=ProductCategoryResponse)
async def update_product_category(
    category_id: int,
    category: ProductCategoryUpdate,
    db: Session = Depends(get_db),
):
    """Update a product category."""
    from ..models.products import ProductCategory
    
    db_category = db.get(ProductCategory, category_id)
    if not db_category:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product category not found",
        )
    
    update_data = category.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_category, field, value)
    
    db.commit()
    db.refresh(db_category)
    return db_category


@router.delete("/categories/{category_id}", status_code=204)
async def delete_product_category(
    category_id: int,
    db: Session = Depends(get_db),
):
    """Delete a product category."""
    from ..models.products import ProductCategory
    
    db_category = db.get(ProductCategory, category_id)
    if not db_category:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product category not found",
        )
    db.delete(db_category)
    db.commit()


# --- Product Unit endpoints ---

@router.get("/units", response_model=List[ProductUnitResponse])
async def list_product_units(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    is_active: Optional[bool] = Query(None),
    db: Session = Depends(get_db),
):
    """List product units with optional filtering."""
    from ..models.products import ProductUnit
    
    query = db.query(ProductUnit)
    
    if is_active is not None:
        query = query.filter(ProductUnit.is_active == is_active)
    
    return query.offset(skip).limit(limit).all()


@router.post("/units", response_model=ProductUnitResponse, status_code=201)
async def create_product_unit(
    unit: ProductUnitCreate,
    db: Session = Depends(get_db),
):
    """Create a new product unit."""
    from ..models.products import ProductUnit
    
    # Check if unit name already exists
    existing = db.query(ProductUnit).filter(ProductUnit.name == unit.name).first()
    if existing:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Product unit '{unit.name}' already exists",
        )
    
    db_unit = ProductUnit(
        name=unit.name,
        amharic_name=unit.amharic_name,
        abbreviation=unit.abbreviation,
        is_active=unit.is_active,
    )
    db.add(db_unit)
    db.commit()
    db.refresh(db_unit)
    return db_unit


@router.get("/units/{unit_id}", response_model=ProductUnitResponse)
async def get_product_unit(
    unit_id: int,
    db: Session = Depends(get_db),
):
    """Get a single product unit by ID."""
    from ..models.products import ProductUnit
    
    db_unit = db.get(ProductUnit, unit_id)
    if not db_unit:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product unit not found",
        )
    return db_unit


@router.put("/units/{unit_id}", response_model=ProductUnitResponse)
async def update_product_unit(
    unit_id: int,
    unit: ProductUnitUpdate,
    db: Session = Depends(get_db),
):
    """Update a product unit."""
    from ..models.products import ProductUnit
    
    db_unit = db.get(ProductUnit, unit_id)
    if not db_unit:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product unit not found",
        )
    
    update_data = unit.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_unit, field, value)
    
    db.commit()
    db.refresh(db_unit)
    return db_unit


@router.delete("/units/{unit_id}", status_code=204)
async def delete_product_unit(
    unit_id: int,
    db: Session = Depends(get_db),
):
    """Delete a product unit."""
    from ..models.products import ProductUnit
    
    db_unit = db.get(ProductUnit, unit_id)
    if not db_unit:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product unit not found",
        )
    db.delete(db_unit)
    db.commit()


# --- Product endpoints ---

@router.get("/", response_model=List[ProductResponse])
async def list_products(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    search: Optional[str] = Query(None, max_length=200, description="Search query"),
    category_id: Optional[int] = Query(None),
    unit_id: Optional[int] = Query(None),
    min_price: Optional[float] = Query(None, ge=0),
    max_price: Optional[float] = Query(None, ge=0),
    min_stock: Optional[int] = Query(None, ge=0),
    is_active: Optional[bool] = Query(None),
    db: Session = Depends(get_db),
):
    """List products with filtering and search."""
    from ..models.products import Product, ProductCategory, ProductUnit
    
    query = db.query(Product)
    
    if search:
        query = query.filter(
            (Product.name.ilike(f"%{search}%")) | 
            (Product.sku.ilike(f"%{search}%"))
        )
    
    if category_id is not None:
        query = query.filter(Product.category_id == category_id)
    
    if unit_id is not None:
        query = query.filter(Product.unit_id == unit_id)
    
    if min_price is not None:
        query = query.filter(Product.sale_price >= min_price)
    
    if max_price is not None:
        query = query.filter(Product.sale_price <= max_price)
    
    if min_stock is not None:
        query = query.filter(Product.stock_quantity >= min_stock)
    
    if is_active is not None:
        query = query.filter(Product.is_active == is_active)
    
    return query.offset(skip).limit(limit).all()


@router.post("/", response_model=ProductResponse, status_code=201)
async def create_product(
    product: ProductCreate,
    db: Session = Depends(get_db),
):
    """Create a new product."""
    from ..models.products import Product, ProductCategory, ProductUnit
    
    # Check if SKU already exists
    existing = db.query(Product).filter(Product.sku == product.sku).first()
    if existing:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Product with SKU '{product.sku}' already exists",
        )
    
    # Validate category and unit exist if provided
    if product.category_id:
        category = db.get(ProductCategory, product.category_id)
        if not category:
            from fastapi import HTTPException
            from fastapi import status
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Product category with ID {product.category_id} not found",
            )
    
    if product.unit_id:
        unit = db.get(ProductUnit, product.unit_id)
        if not unit:
            from fastapi import HTTPException
            from fastapi import status
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Product unit with ID {product.unit_id} not found",
            )
    
    db_product = Product(
        sku=product.sku,
        name=product.name,
        amharic_name=product.amharic_name,
        description=product.description,
        category_id=product.category_id,
        unit_id=product.unit_id,
        cost_price=product.cost_price,
        sale_price=product.sale_price,
        stock_quantity=product.stock_quantity,
        minimum_stock=product.minimum_stock,
        maximum_stock=product.maximum_stock,
        track_inventory=product.track_inventory,
        is_active=product.is_active,
        barcode=product.barcode,
        metadata=product.metadata,
    )
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product


@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(
    product_id: int,
    db: Session = Depends(get_db),
):
    """Get a single product by ID."""
    from ..models.products import Product
    
    db_product = db.get(Product, product_id)
    if not db_product:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )
    return db_product


@router.put("/{product_id}", response_model=ProductResponse)
async def update_product(
    product_id: int,
    product: ProductUpdate,
    db: Session = Depends(get_db),
):
    """Update a product."""
    from ..models.products import Product, ProductCategory, ProductUnit
    
    db_product = db.get(Product, product_id)
    if not db_product:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )
    
    # Update SKU check if provided
    if product.sku is not None and product.sku != db_product.sku:
        existing = db.query(Product).filter(Product.sku == product.sku).first()
        if existing:
            from fastapi import HTTPException
            from fastapi import status
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=f"Product with SKU '{product.sku}' already exists",
            )
        db_product.sku = product.sku
    
    # Update other fields
    update_data = product.model_dump(exclude_unset=True, exclude={"sku"})
    for field, value in update_data.items():
        setattr(db_product, field, value)
    
    # Validate category and unit exist if provided
    if product.category_id is not None:
        category = db.get(ProductCategory, product.category_id)
        if not category:
            from fastapi import HTTPException
            from fastapi import status
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Product category with ID {product.category_id} not found",
            )
        db_product.category_id = product.category_id
    
    if product.unit_id is not None:
        unit = db.get(ProductUnit, product.unit_id)
        if not unit:
            from fastapi import HTTPException
            from fastapi import status
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Product unit with ID {product.unit_id} not found",
            )
        db_product.unit_id = product.unit_id
    
    db.commit()
    db.refresh(db_product)
    return db_product


@router.delete("/{product_id}", status_code=204)
async def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
):
    """Delete a product."""
    from ..models.products import Product
    
    db_product = db.get(Product, product_id)
    if not db_product:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found",
        )
    db.delete(db_product)
    db.commit()