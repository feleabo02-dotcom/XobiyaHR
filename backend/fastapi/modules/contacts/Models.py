"""SQLAlchemy models for Xobiya ERP Contacts module.

Contact/Worker model and related entities.
"""

from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
    ForeignKey,
    Text,
    DECIMAL,
    Index,
)
from sqlalchemy.orm import relationship
from datetime import datetime

from sqlalchemy.orm import declarative_base

Base = declarative_base()


class Contact(Base):
    """Contact entity - can be a customer, supplier, or employee."""
    __allow_unmapped__ = True
    
    __tablename__ = "contacts"
    
    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(200), nullable=False)
    email = Column(String(200), unique=True, nullable=False, index=True)
    phone = Column(String(50), nullable=True)
    type = Column(
        String(50),
        nullable=False,
        default="employee",
        comment="'employee', 'customer', 'supplier', 'vendor'",
    )
    status = Column(
        String(50),
        nullable=False,
        default="active",
        comment="'active', 'inactive', 'archived'",
    )
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(
        DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow
    )
    
    # Multi-language names
    amharic_name = Column(String(200), nullable=True)
    
    # Address fields
    address_line1 = Column(String(300), nullable=True)
    address_line2 = Column(String(300), nullable=True)
    city = Column(String(100), nullable=True)
    state_region = Column(String(100), nullable=True)
    postal_code = Column(String(20), nullable=True)
    country = Column(String(100), default="Ethiopia")
    
    # Contact notes
    notes = Column(Text, nullable=True)
    
    # Relationships
    employee: relationship = relationship(
        "Employee", uselist=False, back_populates="contact", cascade="all, delete-orphan"
    )
    customer: relationship = relationship(
        "Customer", uselist=False, back_populates="contact", cascade="all, delete-orphan"
    )
    supplier: relationship = relationship(
        "Supplier", uselist=False, back_populates="contact", cascade="all, delete-orphan"
    )
    
    __table_args__ = (
        Index("ix_contacts_type", "type"),
        Index("ix_contacts_status", "status"),
    )


class Employee(Contact):
    """Employee-specific fields linked to Contact."""
    
    __tablename__ = "employees"
    __inherit__ = True
    
    id = Column(Integer, ForeignKey("contacts.id"), primary_key=True)
    
    # Employment details
    employee_id = Column(String(50), unique=True, nullable=False, index=True)
    hire_date = Column(DateTime, nullable=True)
    termination_date = Column(DateTime, nullable=True)
    job_title = Column(String(200), nullable=True)
    department = Column(String(200), nullable=True)
    supervisor_id = Column(Integer, ForeignKey("employees.id"), nullable=True)
    employment_type = Column(
        String(50),
        nullable=False,
        default="full_time",
        comment="'full_time', 'part_time', 'contract', 'intern'",
    )
    work_status = Column(
        String(50),
        nullable=False,
        default="onboarding",
        comment="'onboarding', 'active', 'on_leave', 'terminated'",
    )
    
    # Contact info
    emergency_contact_name = Column(String(200), nullable=True)
    emergency_contact_phone = Column(String(50), nullable=True)
    personal_email = Column(String(200), nullable=True)
    
    # Relationships
    contact: relationship = relationship("Contact", back_populates="employee")
    supervisor: relationship = relationship(
        "Employee", remote_side="[id]", back_populates="subordinates"
    )
    subordinates: relationship = relationship(
        "Employee", foreign_keys=[supervisor_id], back_populates="supervisor"
    )
    attendance: relationship = relationship(
        "Attendance", back_populates="employee", cascade="all, delete-orphan"
    )
    
    __table_args__ = (
        Index("ix_employees_employee_id", "employee_id"),
        Index("ix_employees_hire_date", "hire_date"),
    )


class Customer(Contact):
    """Customer-specific fields linked to Contact."""
    
    __tablename__ = "customers"
    __inherit__ = True
    
    id = Column(Integer, ForeignKey("contacts.id"), primary_key=True)
    
    # Customer tier/segment
    tier = Column(
        String(50),
        nullable=False,
        default="standard",
        comment="'standard', 'premium', 'vip'",
    )
    credit_limit = Column(DECIMAL(12, 2), nullable=True, default=0)
    preferred_contact = Column(String(100), nullable=True)
    
    # Sales relationships
    sales_representative_id = Column(Integer, ForeignKey("employees.id"), nullable=True)
    
    # Relationships
    contact: relationship = relationship("Contact", back_populates="customer")
    sales_representative: relationship = relationship(
        "Employee", foreign_keys=[sales_representative_id]
    )
    orders: relationship = relationship(
        "Order", back_populates="customer", cascade="all, delete-orphan"
    )
    payments: relationship = relationship(
        "Payment", back_populates="customer", cascade="all, delete-orphan"
    )
    
    __table_args__ = (
        Index("ix_customers_tier", "tier"),
    )


class Supplier(Contact):
    """Supplier-specific fields linked to Contact."""
    
    __tablename__ = "suppliers"
    __inherit__ = True
    
    id = Column(Integer, ForeignKey("contacts.id"), primary_key=True)
    
    # Supplier information
    category = Column(
        String(100),
        nullable=True,
        comment="Raw materials, services, equipment, etc.",
    )
    tax_id = Column(String(50), nullable=True)  # VAT ID
    payment_terms = Column(String(100), nullable=True)  # e.g., "Net 30"
    is_verified = Column(Boolean, default=False)
    
    # Relationships
    contact: relationship = relationship("Contact", back_populates="supplier")
    purchases: relationship = relationship(
        "Purchase", back_populates="supplier", cascade="all, delete-orphan"
    )
    deliveries: relationship = relationship(
        "Delivery", back_populates="supplier", cascade="all, delete-orphan"
    )
    
    __table_args__ = (
        Index("ix_suppliers_category", "category"),
        Index("ix_suppliers_verified", "is_verified"),
    )