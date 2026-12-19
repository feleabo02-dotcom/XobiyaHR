"""SQLAlchemy models for Xobiya ERP Products module."""

from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
    ForeignKey,
    Numeric,
    Text,
    Index,
)
from sqlalchemy.orm import relationship
from datetime import datetime

from sqlalchemy.orm import declarative_base

Base = declarative_base()


class ProductCategory(Base):
    """Product category for classification."""
    
    __tablename__ = "product_categories"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False, unique=True, index=True)
    amharic_name = Column(String(200), nullable=True)
    description = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(
        DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow
    )
    
    __allow_unmapped__ = True
    
    products: relationship = relationship(
        "Product", back_populates="category", cascade="all, delete-orphan"
    )
    
    __table_args__ = (
        Index("ix_product_categories_name", "name"),
    )


class ProductUnit(Base):
    """Unit of measure for products."""
    
    __tablename__ = "product_units"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), nullable=False, unique=True, index=True)
    amharic_name = Column(String(100), nullable=True)
    abbreviation = Column(String(10), nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    
    __allow_unmapped__ = True
    
    products: relationship = relationship(
        "Product", back_populates="unit", cascade="all, delete-orphan"
    )
    
    __table_args__ = (
        Index("ix_product_units_name", "name"),
    )


class Product(Base):
    """Product/entity item for sale."""
    
    __tablename__ = "products"
    
    id = Column(Integer, primary_key=True, index=True)
    sku = Column(String(50), unique=True, nullable=False, index=True)
    name = Column(String(200), nullable=False)
    amharic_name = Column(String(200), nullable=True)
    description = Column(Text, nullable=True)
    category_id = Column(Integer, ForeignKey("product_categories.id"), nullable=True)
    unit_id = Column(Integer, ForeignKey("product_units.id"), nullable=True)
    cost_price = Column(Numeric(12, 2), nullable=False, default=0)  # Cost in ETB
    sale_price = Column(Numeric(12, 2), nullable=False, default=0)  # Sale price in ETB
    stock_quantity = Column(Integer, nullable=False, default=0)
    minimum_stock = Column(Integer, nullable=False, default=5)
    maximum_stock = Column(Integer, nullable=True)
    track_inventory = Column(Boolean, default=True)
    is_active = Column(Boolean, default=True)
    barcode = Column(String(100), nullable=True)
    extra_data = Column(Text, nullable=True)  # JSON for additional attributes
    
    __allow_unmapped__ = True
    
    # Relationships
    category: relationship = relationship(
        "ProductCategory", back_populates="products", cascade="all, delete-orphan"
    )
    unit: relationship = relationship(
        "ProductUnit", back_populates="products", cascade="all, delete-orphan"
    )
    sales_lines: relationship = relationship(
        "SalesLine", back_populates="product", cascade="all, delete-orphan"
    )
    inventory_movements: relationship = relationship(
        "InventoryMovement", back_populates="product", cascade="all, delete-orphan"
    )
    stock_transactions: relationship = relationship(
        "StockTransaction", back_populates="product", cascade="all, delete-orphan"
    )
    
    __table_args__ = (
        Index("ix_products_sku", "sku"),
        Index("ix_products_category_id", "category_id"),
        Index("ix_products_stock_quantity", "stock_quantity"),
    )