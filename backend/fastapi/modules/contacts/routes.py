"""API routes for Xobiya ERP Contacts module."""

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional

from ...db import get_db
from .Models import Contact, Employee, Customer, Supplier
from .schemas import (
    ContactCreate,
    ContactUpdate,
    ContactResponse,
    EmployeeCreate,
    EmployeeUpdate,
    EmployeeResponse,
    CustomerCreate,
    CustomerUpdate,
    CustomerResponse,
    SupplierCreate,
    SupplierUpdate,
    SupplierResponse,
    ContactSearch,
    EmployeeSearch,
)


router = APIRouter(prefix="/contacts", tags=["Contacts"])


# --- Contact endpoints ---

@router.get("/", response_model=List[ContactResponse])
async def list_contacts(
    contact_type: Optional[str] = Query(None, description="Filter by type: employee/customer/supplier"),
    status: Optional[str] = Query(None, description="Filter by status"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(100, ge=1, le=500, description="Maximum records to return"),
    db: Session = Depends(get_db),
):
    """List contacts with optional filtering."""
    query = db.query(Contact)
    
    if contact_type:
        query = query.filter(Contact.type == contact_type)
    if status:
        query = query.filter(Contact.status == status)
    
    return query.offset(skip).limit(limit).all()


@router.post("/", response_model=ContactResponse, status_code=201)
async def create_contact(
    contact: ContactCreate,
    db: Session = Depends(get_db),
):
    """Create a new contact."""
    db_contact = Contact(
        full_name=contact.full_name,
        email=contact.email,
        phone=contact.phone,
        type=contact.contact_type,
        status=contact.status,
        amharic_name=contact.amharic_name,
        address_line1=contact.address_line1,
        address_line2=contact.address_line2,
        city=contact.city,
        state_region=contact.state_region,
        postal_code=contact.postal_code,
        country=contact.country,
        notes=contact.notes,
    )
    db.add(db_contact)
    db.commit()
    db.refresh(db_contact)
    return db_contact


@router.get("/{contact_id}", response_model=ContactResponse)
async def get_contact(
    contact_id: int,
    db: Session = Depends(get_db),
):
    """Get a single contact by ID."""
    db_contact = db.get(Contact, contact_id)
    if not db_contact:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Contact not found",
        )
    return db_contact


@router.put("/{contact_id}", response_model=ContactResponse)
async def update_contact(
    contact_id: int,
    contact: ContactUpdate,
    db: Session = Depends(get_db),
):
    """Update a contact."""
    db_contact = db.get(Contact, contact_id)
    if not db_contact:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Contact not found",
        )
    
    update_data = contact.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_contact, field, value)
    
    db.commit()
    db.refresh(db_contact)
    return db_contact


@router.delete("/{contact_id}", status_code=204)
async def delete_contact(
    contact_id: int,
    db: Session = Depends(get_db),
):
    """Delete a contact."""
    db_contact = db.get(Contact, contact_id)
    if not db_contact:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Contact not found",
        )
    db.delete(db_contact)
    db.commit()


# --- Employee endpoints ---

@router.get("/employees", response_model=List[EmployeeResponse])
async def list_employees(
    department: Optional[str] = Query(None, description="Filter by department"),
    employment_type: Optional[str] = Query(None, description="Filter by employment type"),
    work_status: Optional[str] = Query(None, description="Filter by work status"),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    db: Session = Depends(get_db),
):
    """List employees with filtering."""
    query = db.query(Employee)
    
    if department:
        query = query.filter(Employee.department.ilike(f"%{department}%"))
    if employment_type:
        query = query.filter(Employee.employment_type == employment_type)
    if work_status:
        query = query.filter(Employee.work_status == work_status)
    
    return query.offset(skip).limit(limit).all()


@router.post("/employees", response_model=EmployeeResponse, status_code=201)
async def create_employee(
    employee: EmployeeCreate,
    db: Session = Depends(get_db),
):
    """Create a new employee."""
    # Check if employee ID already exists
    existing = db.query(Employee).filter(Employee.employee_id == employee.employee_id).first()
    if existing:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=f"Employee with ID {employee.employee_id} already exists",
        )
    
    # Create contact first if not already created
    db_contact = Contact(
        full_name=employee.full_name,
        email=employee.email,
        phone=employee.phone,
        type="employee",
        status=employee.work_status,
        amharic_name=employee.amharic_name,
        address_line1=employee.address_line1,
        address_line2=employee.address_line2,
        city=employee.city,
        state_region=employee.state_region,
        postal_code=employee.postal_code,
        country=employee.country,
        notes=employee.notes,
    )
    db.add(db_contact)
    db.commit()
    db.refresh(db_contact)
    
    # Create employee record
    db_employee = Employee(
        contact_id=db_contact.id,
        employee_id=employee.employee_id,
        hire_date=employee.hire_date,
        termination_date=employee.termination_date,
        job_title=employee.job_title,
        department=employee.department,
        employment_type=employee.employment_type,
        work_status=employee.work_status,
        emergency_contact_name=employee.emergency_contact_name,
        emergency_contact_phone=employee.emergency_contact_phone,
        personal_email=employee.personal_email,
    )
    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)
    return db_employee


@router.get("/employees/{employee_id}", response_model=EmployeeResponse)
async def get_employee(
    employee_id: int,
    db: Session = Depends(get_db),
):
    """Get a single employee by ID."""
    db_employee = db.get(Employee, employee_id)
    if not db_employee:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found",
        )
    return db_employee


@router.put("/employees/{employee_id}", response_model=EmployeeResponse)
async def update_employee(
    employee_id: int,
    employee: EmployeeUpdate,
    db: Session = Depends(get_db),
):
    """Update an employee."""
    db_employee = db.get(Employee, employee_id)
    if not db_employee:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found",
        )
    
    # Update contact fields
    if employee.full_name is not None:
        db_contact = db.get(Contact, db_employee.contact_id)
        if db_contact:
            db_contact.full_name = employee.full_name
    
    update_data = employee.model_dump(exclude_unset=True, exclude={"full_name"})
    for field, value in update_data.items():
        setattr(db_employee, field, value)
    
    db.commit()
    db.refresh(db_employee)
    return db_employee


@router.delete("/employees/{employee_id}", status_code=204)
async def delete_employee(
    employee_id: int,
    db: Session = Depends(get_db),
):
    """Delete an employee."""
    db_employee = db.get(Employee, employee_id)
    if not db_employee:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found",
        )
    db.delete(db_employee)
    db.commit()


# --- Customer endpoints ---

@router.get("/customers", response_model=List[CustomerResponse])
async def list_customers(
    tier: Optional[str] = Query(None, description="Filter by tier: standard/premium/vip"),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    db: Session = Depends(get_db),
):
    """List customers with filtering."""
    query = db.query(Customer)
    
    if tier:
        query = query.filter(Customer.tier == tier)
    
    return query.offset(skip).limit(limit).all()


@router.post("/customers", response_model=CustomerResponse, status_code=201)
async def create_customer(
    customer: CustomerCreate,
    db: Session = Depends(get_db),
):
    """Create a new customer."""
    # Check if email already exists
    existing = db.query(Customer).filter(Customer.email == customer.email).first()
    if existing:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Customer with this email already exists",
        )
    
    db_contact = Contact(
        full_name=customer.full_name,
        email=customer.email,
        phone=customer.phone,
        type="customer",
        status=customer.status,
        amharic_name=customer.amharic_name,
        address_line1=customer.address_line1,
        address_line2=customer.address_line2,
        city=customer.city,
        state_region=customer.state_region,
        postal_code=customer.postal_code,
        country=customer.country,
        notes=customer.notes,
    )
    db.add(db_contact)
    db.commit()
    db.refresh(db_contact)
    
    db_customer = Customer(
        contact_id=db_contact.id,
        tier=customer.tier,
        credit_limit=customer.credit_limit,
        preferred_contact=customer.preferred_contact,
    )
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    return db_customer


@router.get("/customers/{customer_id}", response_model=CustomerResponse)
async def get_customer(
    customer_id: int,
    db: Session = Depends(get_db),
):
    """Get a single customer by ID."""
    db_customer = db.get(Customer, customer_id)
    if not db_customer:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Customer not found",
        )
    return db_customer


@router.put("/customers/{customer_id}", response_model=CustomerResponse)
async def update_customer(
    customer_id: int,
    customer: CustomerUpdate,
    db: Session = Depends(get_db),
):
    """Update a customer."""
    db_customer = db.get(Customer, customer_id)
    if not db_customer:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Customer not found",
        )
    
    # Update contact fields
    db_contact = db.get(Contact, db_customer.contact_id)
    if db_contact:
        update_data = customer.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            if hasattr(db_contact, field):
                setattr(db_contact, field, value)
    
    db.commit()
    db.refresh(db_customer)
    return db_customer


# --- Supplier endpoints ---

@router.get("/suppliers", response_model=List[SupplierResponse])
async def list_suppliers(
    category: Optional[str] = Query(None, description="Filter by supplier category"),
    verified: Optional[bool] = Query(None, description="Filter by verified status"),
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=500),
    db: Session = Depends(get_db),
):
    """List suppliers with filtering."""
    query = db.query(Supplier)
    
    if category:
        query = query.filter(Supplier.category == category)
    if verified is not None:
        query = query.filter(Supplier.is_verified == verified)
    
    return query.offset(skip).limit(limit).all()


@router.post("/suppliers", response_model=SupplierResponse, status_code=201)
async def create_supplier(
    supplier: SupplierCreate,
    db: Session = Depends(get_db),
):
    """Create a new supplier."""
    # Check if email already exists
    existing = db.query(Supplier).filter(Supplier.email == supplier.email).first()
    if existing:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Supplier with this email already exists",
        )
    
    db_contact = Contact(
        full_name=supplier.full_name,
        email=supplier.email,
        phone=supplier.phone,
        type="supplier",
        status=supplier.status,
        amharic_name=supplier.amharic_name,
        address_line1=supplier.address_line1,
        address_line2=supplier.address_line2,
        city=supplier.city,
        state_region=supplier.state_region,
        postal_code=supplier.postal_code,
        country=supplier.country,
        notes=supplier.notes,
    )
    db.add(db_contact)
    db.commit()
    db.refresh(db_contact)
    
    db_supplier = Supplier(
        contact_id=db_contact.id,
        category=supplier.category,
        tax_id=supplier.tax_id,
        payment_terms=supplier.payment_terms,
        is_verified=supplier.is_verified,
    )
    db.add(db_supplier)
    db.commit()
    db.refresh(db_supplier)
    return db_supplier


@router.get("/suppliers/{supplier_id}", response_model=SupplierResponse)
async def get_supplier(
    supplier_id: int,
    db: Session = Depends(get_db),
):
    """Get a single supplier by ID."""
    db_supplier = db.get(Supplier, supplier_id)
    if not db_supplier:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Supplier not found",
        )
    return db_supplier


@router.put("/suppliers/{supplier_id}", response_model=SupplierResponse)
async def update_supplier(
    supplier_id: int,
    supplier: SupplierUpdate,
    db: Session = Depends(get_db),
):
    """Update a supplier."""
    db_supplier = db.get(Supplier, supplier_id)
    if not db_supplier:
        from fastapi import HTTPException
        from fastapi import status
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Supplier not found",
        )
    
    # Update contact fields
    db_contact = db.get(Contact, db_supplier.contact_id)
    if db_contact:
        update_data = supplier.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            if hasattr(db_contact, field):
                setattr(db_contact, field, value)
    
    db.commit()
    db.refresh(db_supplier)
    return db_supplier