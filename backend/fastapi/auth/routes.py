"""Authentication routes for Xobiya ERP - JWT based auth."""

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import JSONResponse
from passlib.context import CryptContext
from jose import JWTError, jwt
from typing import Optional

from ..config import settings
from ..db import get_db, Session
from ..models import User

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

router = APIRouter(prefix="/auth", tags=["Authentication"])


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash."""
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    """Hash a password."""
    return pwd_context.hash(password)


def create_access_token(data: dict, expires_delta: Optional[int] = None) -> str:
    """Create JWT access token."""
    to_encode = data.copy()
    if expires_delta:
        from datetime import datetime, timedelta
        expire = datetime.utcnow() + timedelta(minutes=expires_delta)
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    
    encoded_jwt = jwt.encode(
        to_encode, 
        settings.SECRET_KEY, 
        algorithm=settings.ALGORITHM
    )
    return encoded_jwt


def decode_token(token: str) -> dict:
    """Decode JWT token."""
    try:
        payload = jwt.decode(
            token, 
            settings.SECRET_KEY, 
            algorithms=[settings.ALGORITHM]
        )
        return payload
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )


# In a real app, you'd use a proper User model from the database
# For now, we'll set up the auth structure

@router.post("/register", tags=["Authentication"], status_code=status.HTTP_201_CREATED)
async def register(
    from pydantic import BaseModel, Field
    
    class RegisterRequest(BaseModel):
        email: str = Field(..., description="User email")
        password: str = Field(..., min_length=6, description="User password")
        full_name: str = Field(default="", description="Full name")
        role: str = Field(default="employee", description="User role")
    
    body: RegisterRequest,
    db: Session = Depends(get_db),
):
    """Register a new user."""
    # Check if user already exists
    from ..models import User
    existing_user = db.query(User).filter(User.email == body.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered",
        )
    
    # Hash password
    hashed_password = get_password_hash(body.password)
    
    # Create user
    from ..models import User, UserRole, Role
    user = User(
        email=body.email,
        full_name=body.full_name,
        hashed_password=hashed_password,
        role=body.role,
        is_active=True,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    
    # Create access token
    access_token = create_access_token(data={"sub": user.email, "user_id": str(user.id), "role": user.role})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": str(user.id),
            "email": user.email,
            "full_name": user.full_name,
            "role": user.role,
        },
    }


@router.post("/login", tags=["Authentication"])
async def login(
    from pydantic import BaseModel
    
    class LoginRequest(BaseModel):
        email: str = Field(..., description="User email")
        password: str = Field(..., description="User password")
    
    body: LoginRequest,
    db: Session = Depends(get_db),
):
    """Login user and return JWT token."""
    from ..models import User
    
    # Find user by email
    user = db.query(User).filter(User.email == body.email).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Verify password
    if not verify_password(body.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Create access token
    access_token = create_access_token(data={"sub": user.email, "user_id": str(user.id), "role": user.role})
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": str(user.id),
            "email": user.email,
            "full_name": user.full_name,
            "role": user.role,
        },
    }


@router.get("/me", tags=["Authentication"])
async def get_current_user(
    from fastapi.security import OAuth2PasswordBearer
    from ..db import get_db, Session
    from ..models import User
    from .dependencies import get_current_user
    
    current_user = await get_current_user(db=db)
    return current_user