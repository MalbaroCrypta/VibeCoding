from datetime import datetime

from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    email: EmailStr
    is_admin: bool

    class Config:
        from_attributes = True


class TokenOut(BaseModel):
    access_token: str


class ProductBase(BaseModel):
    name: str
    description: str
    image_url: str
    category: str
    price: float
    stock: int = 0
    rating: float = 4.0


class ProductCreate(ProductBase):
    pass


class ProductOut(ProductBase):
    id: int

    class Config:
        from_attributes = True


class CheckoutRequest(BaseModel):
    gateway: str
    amount: float
    currency: str = 'USD'


class CheckoutResponse(BaseModel):
    provider_reference: str
    status: str


class OrderCreate(BaseModel):
    total: float
    payment_method: str


class OrderOut(BaseModel):
    id: int
    user_id: int
    total: float
    payment_method: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
