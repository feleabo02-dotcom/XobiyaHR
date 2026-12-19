"""Pydantic schemas for Xobiya ERP Products module."""

from datetime import datetime
from pydantic import BaseModel, Field, validator
from typing import Optional, List, Dict, Any


class ProductCategoryBase(BaseModel):
    """Base product category fields."""
    name: str = Field(..., max_length=200, description="Category name")
    amharic_name: Optional[str] = Field(None, max_length=200, description="Amharic name")
    description: Optional[str] = Field(None, description="Category description")
    is_active: bool = Field(default=True, description="Whether category is active")


class ProductCategoryCreate(ProductCategoryBase):
    """Schema for creating a product category."""
    pass


class ProductCategoryUpdate(BaseModel):
    """Schema for updating a product category."""
    name: Optional[str] = Field(None, max_length=200, description="Category name")
    amharic_name: Optional[str] = Field(None, max_length=200)
    description: Optional[str] = Field(None)
    is_active: Optional[bool] = Field(None, description="Whether category is active")
    
    @validator("name")
    def validate_name(cls, v):
        if v is None:
            return v
        if not v.strip():
            raise ValueError("Category name cannot be empty")
        return v


class ProductCategoryResponse(ProductCategoryBase):
    """Schema for product category API response."""
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class ProductUnitBase(BaseModel):
    """Base product unit fields."""
    name: str = Field(..., max_length=50, description="Unit of measure name")
    amharic_name: Optional[str] = Field(None, max_length=100)
    abbreviation: Optional[str] = Field(None, max_length=10, description="Unit abbreviation (e.g., 'pcs', 'kg')")
    is_active: bool = Field(default=True, description="Whether unit is active")


class ProductUnitCreate(ProductUnitBase):
    """Schema for creating a product unit."""
    pass


class ProductUnitUpdate(BaseModel):
    """Schema for updating a product unit."""
    name: Optional[str] = Field(None, max_length=50, description="Unit name")
    amharic_name: Optional[str] = Field(None, max_length=100)
    abbreviation: Optional[str] = Field(None, max_length=10)
    is_active: Optional[bool] = Field(None, description="Whether unit is active")
    
    @validator("name")
    def validate_name(cls, v):
        if v is None:
            return v
        if not v.strip():
            raise ValueError("Unit name cannot be empty")
        return v


class ProductUnitResponse(ProductUnitBase):
    """Schema for product unit API response."""
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class ProductBase(BaseModel):
    """Base product fields."""
    sku: str = Field(..., max_length=50, description="Stock Keeping Unit")
    name: str = Field(..., max_length=200, description="Product name")
    amharic_name: Optional[str] = Field(None, max_length=200, description="Amharic name")
    description: Optional[str] = Field(None, description="Product description")
    category_id: Optional[int] = Field(None, description="Product category ID")
    unit_id: Optional[int] = Field(None, description="Product unit ID")
    cost_price: float = Field(..., ge=0, description="Cost price in ETB")
    sale_price: float = Field(..., ge=0, description="Sale price in ETB")
    stock_quantity: int = Field(
        default=0, ge=0, description="Current stock quantity"
    )
    minimum_stock: int = Field(
        default=5, ge=0, description="Minimum stock level"
    )
    maximum_stock: Optional[int] = Field(
        None, ge=0, description="Maximum stock level"
    )
    track_inventory: bool = Field(default=True, description="Track inventory")
    is_active: bool = Field(default=True, description="Whether product is active")
    barcode: Optional[str] = Field(None, max_length=100, description="Barcode")
    extra_data: Optional[Dict[str, Any]] = Field(None, description="Additional product data as JSON")


class ProductCreate(ProductBase):
    """Schema for creating a product."""
    pass


class ProductUpdate(BaseModel):
    """Schema for updating a product."""
    sku: Optional[str] = Field(None, max_length=50, description="SKU")
    name: Optional[str] = Field(None, max_length=200, description="Product name")
    amharic_name: Optional[str] = Field(None, max_length=200)
    description: Optional[str] = Field(None)
    category_id: Optional[int] = Field(None, description="Product category ID")
    unit_id: Optional[int] = Field(None, description="Product unit ID")
    cost_price: Optional[float] = Field(None, ge=0, description="Cost price")
    sale_price: Optional[float] = Field(None, ge=0, description="Sale price")
    stock_quantity: Optional[int] = Field(None, ge=0, description="Stock quantity")
    minimum_stock: Optional[int] = Field(None, ge=0, description="Minimum stock")
    maximum_stock: Optional[int] = Field(None, ge=0, description="Maximum stock")
    track_inventory: Optional[bool] = Field(None, description="Track inventory")
    is_active: Optional[bool] = Field(None, description="Whether product is active")
    barcode: Optional[str] = Field(None, max_length=100)
    metadata: Optional[Dict[str, Any]] = Field(None)
    
    @validator("sku")
    def validate_sku(cls, v):
        if v is None:
            return v
        if not v.strip():
            raise ValueError("SKU cannot be empty")
        return v
    
    @validator("sale_price")
    def validate_sale_price(cls, v):
        if v is not None and v < 0:
            raise ValueError("Sale price must be non-negative")
        return v


class ProductResponse(ProductBase):
    """Schema for product API response."""
    id: int
    category: Optional[ProductCategoryResponse] = None
    unit: Optional[ProductUnitResponse] = None
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class ProductSearch(BaseModel):
    """Schema for product search/filter."""
    query: Optional[str] = Field(None, max_length=200, description="Search query (name/SKU)")
    category_id: Optional[int] = Field(None, description="Filter by category")
    unit_id: Optional[int] = Field(None, description="Filter by unit")
    min_price: Optional[float] = Field(None, ge=0, description="Minimum price")
    max_price: Optional[float] = Field(None, ge=0, description="Maximum price")
    min_stock: Optional[int] = Field(None, ge=0, description="Minimum stock filter")
    is_active: Optional[bool] = Field(None, description="Filter by active status")