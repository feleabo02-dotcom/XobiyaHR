"""Pydantic schemas for Xobiya ERP Contacts module."""

from datetime import datetime
from pydantic import BaseModel, Field, validator
from typing import Optional, List, Dict, Any


# --- Contact Schemas ---

class ContactBase(BaseModel):
    """Base contact fields."""
    full_name: str = Field(..., max_length=200, description="Full name of contact")
    email: str = Field(..., max_length=200, description="Email address")
    phone: Optional[str] = Field(None, max_length=50, description="Phone number")
    contact_type: str = Field(
        ..., 
        max_length=50, 
        description="Type: 'employee', 'customer', 'supplier', 'vendor'"
    )
    status: str = Field(
        default="active", 
        max_length=50, 
        description="Status: 'active', 'inactive', 'archived'"
    )
    amharic_name: Optional[str] = Field(None, max_length=200, description="Amharic name")
    
    # Address
    address_line1: Optional[str] = Field(None, max_length=300, description="Address line 1")
    address_line2: Optional[str] = Field(None, max_length=300, description="Address line 2")
    city: Optional[str] = Field(None, max_length=100, description="City")
    state_region: Optional[str] = Field(None, max_length=100, description="State/Region")
    postal_code: Optional[str] = Field(None, max_length=20, description="Postal code")
    country: str = Field("Ethiopia", max_length=100, description="Country")
    
    notes: Optional[str] = Field(None, description="Contact notes")
    
    @validator("contact_type")
    def validate_contact_type(cls, v):
        allowed = ["employee", "customer", "supplier", "vendor"]
        if v not in allowed:
            raise ValueError(f"contact_type must be one of: {allowed}")
        return v
    
    @validator("status")
    def validate_status(cls, v):
        allowed = ["active", "inactive", "archived"]
        if v not in allowed:
            raise ValueError(f"status must be one of: {allowed}")
        return v


class ContactCreate(ContactBase):
    """Schema for creating a contact."""
    pass


class ContactUpdate(BaseModel):
    """Schema for updating a contact."""
    full_name: Optional[str] = Field(None, max_length=200, description="Full name")
    phone: Optional[str] = Field(None, max_length=50, description="Phone number")
    contact_type: Optional[str] = Field(None, max_length=50, description="Contact type")
    status: Optional[str] = Field(None, max_length=50, description="Status")
    amharic_name: Optional[str] = Field(None, max_length=200, description="Amharic name")
    address_line1: Optional[str] = Field(None, max_length=300, description="Address line 1")
    address_line2: Optional[str] = Field(None, max_length=300, description="Address line 2")
    city: Optional[str] = Field(None, max_length=100, description="City")
    state_region: Optional[str] = Field(None, max_length=100, description="State/Region")
    postal_code: Optional[str] = Field(None, max_length=20, description="Postal code")
    country: Optional[str] = Field(None, max_length=100, description="Country")
    notes: Optional[str] = Field(None, description="Contact notes")
    
    @validator("contact_type")
    def validate_contact_type(cls, v):
        if v is None:
            return v
        allowed = ["employee", "customer", "supplier", "vendor"]
        if v not in allowed:
            raise ValueError(f"contact_type must be one of: {allowed}")
        return v
    
    @validator("status")
    def validate_status(cls, v):
        if v is None:
            return v
        allowed = ["active", "inactive", "archived"]
        if v not in allowed:
            raise ValueError(f"status must be one of: {allowed}")
        return v


class ContactResponse(ContactBase):
    """Schema for contact API response."""
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


# --- Employee Schemas ---

class EmployeeBase(ContactBase):
    """Base employee fields."""
    employee_id: str = Field(..., max_length=50, description="Employee ID")
    hire_date: Optional[datetime] = Field(None, description="Hire date")
    termination_date: Optional[datetime] = Field(None, description="Termination date")
    job_title: Optional[str] = Field(None, max_length=200, description="Job title")
    department: Optional[str] = Field(None, max_length=200, description="Department")
    employment_type: str = Field(
        default="full_time",
        max_length=50,
        description="Employment type: 'full_time', 'part_time', 'contract', 'intern'"
    )
    work_status: str = Field(
        default="onboarding",
        max_length=50,
        description="Work status: 'onboarding', 'active', 'on_leave', 'terminated'"
    )
    emergency_contact_name: Optional[str] = Field(None, max_length=200)
    emergency_contact_phone: Optional[str] = Field(None, max_length=50)
    personal_email: Optional[str] = Field(None, max_length=200)


class EmployeeCreate(EmployeeBase):
    """Schema for creating an employee."""
    pass


class EmployeeUpdate(BaseModel):
    """Schema for updating an employee."""
    full_name: Optional[str] = Field(None, max_length=200, description="Full name")
    employee_id: Optional[str] = Field(None, max_length=50, description="Employee ID")
    hire_date: Optional[datetime] = Field(None, description="Hire date")
    termination_date: Optional[datetime] = Field(None, description="Termination date")
    job_title: Optional[str] = Field(None, max_length=200, description="Job title")
    department: Optional[str] = Field(None, max_length=200, description="Department")
    employment_type: Optional[str] = Field(None, max_length=50, description="Employment type")
    work_status: Optional[str] = Field(None, max_length=50, description="Work status")
    emergency_contact_name: Optional[str] = Field(None, max_length=200)
    emergency_contact_phone: Optional[str] = Field(None, max_length=50)
    personal_email: Optional[str] = Field(None, max_length=200)
    
    @validator("employment_type")
    def validate_employment_type(cls, v):
        if v is None:
            return v
        allowed = ["full_time", "part_time", "contract", "intern"]
        if v not in allowed:
            raise ValueError(f"employment_type must be one of: {allowed}")
        return v
    
    @validator("work_status")
    def validate_work_status(cls, v):
        if v is None:
            return v
        allowed = ["onboarding", "active", "on_leave", "terminated"]
        if v not in allowed:
            raise ValueError(f"work_status must be one of: {allowed}")
        return v


class EmployeeResponse(EmployeeBase):
    """Schema for employee API response."""
    id: int
    contact_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


# --- Customer Schemas ---

class CustomerBase(ContactBase):
    """Base customer fields."""
    tier: str = Field(
        default="standard",
        max_length=50,
        description="Customer tier: 'standard', 'premium', 'vip'"
    )
    credit_limit: float = Field(
        default=0,
        ge=0,
        description="Credit limit in ETB"
    )
    preferred_contact: Optional[str] = Field(None, max_length=100)


class CustomerCreate(CustomerBase):
    """Schema for creating a customer."""
    pass


class CustomerUpdate(BaseModel):
    """Schema for updating a customer."""
    full_name: Optional[str] = Field(None, max_length=200, description="Full name")
    tier: Optional[str] = Field(None, max_length=50, description="Customer tier")
    credit_limit: Optional[float] = Field(None, ge=0, description="Credit limit")
    preferred_contact: Optional[str] = Field(None, max_length=100)
    
    @validator("tier")
    def validate_tier(cls, v):
        if v is None:
            return v
        allowed = ["standard", "premium", "vip"]
        if v not in allowed:
            raise ValueError(f"tier must be one of: {allowed}")
        return v


class CustomerResponse(CustomerBase):
    """Schema for customer API response."""
    id: int
    contact_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


# --- Supplier Schemas ---

class SupplierBase(ContactBase):
    """Base supplier fields."""
    category: Optional[str] = Field(None, max_length=100, description="Supplier category")
    tax_id: Optional[str] = Field(None, max_length=50, description="Tax ID / VAT")
    payment_terms: Optional[str] = Field(None, max_length=100, description="Payment terms (e.g., 'Net 30')")
    is_verified: bool = Field(default=False, description="Is supplier verified")


class SupplierCreate(SupplierBase):
    """Schema for creating a supplier."""
    pass


class SupplierUpdate(BaseModel):
    """Schema for updating a supplier."""
    full_name: Optional[str] = Field(None, max_length=200, description="Full name")
    category: Optional[str] = Field(None, max_length=100, description="Supplier category")
    tax_id: Optional[str] = Field(None, max_length=50, description="Tax ID / VAT")
    payment_terms: Optional[str] = Field(None, max_length=100, description="Payment terms")
    is_verified: Optional[bool] = Field(None, description="Is supplier verified")
    
    @validator("is_verified")
    def validate_is_verified(cls, v):
        if v is None:
            return v
        if not isinstance(v, bool):
            raise ValueError("is_verified must be boolean")
        return v


class SupplierResponse(SupplierBase):
    """Schema for supplier API response."""
    id: int
    contact_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


# --- Search/Filter Schemas ---

class ContactSearch(BaseModel):
    """Schema for contact search/filter."""
    query: Optional[str] = Field(None, max_length=200, description="Search query (name/email)")
    contact_type: Optional[str] = Field(None, max_length=50, description="Filter by type: employee/customer/supplier")
    status: Optional[str] = Field(None, max_length=50, description="Filter by status")
    city: Optional[str] = Field(None, max_length=100, description="Filter by city")
    country: Optional[str] = Field(None, max_length=100, description="Filter by country")


class EmployeeSearch(ContactSearch):
    """Schema for employee search."""
    department: Optional[str] = Field(None, max_length=200, description="Filter by department")
    employment_type: Optional[str] = Field(None, max_length=50, description="Filter by employment type")