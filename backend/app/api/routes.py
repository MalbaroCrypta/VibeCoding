from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, require_admin
from app.db.session import get_db
from app.models.models import Order, Product, User
from app.schemas.schemas import (
    CheckoutRequest,
    CheckoutResponse,
    OrderCreate,
    OrderOut,
    ProductCreate,
    ProductOut,
    TokenOut,
    UserCreate,
    UserOut,
)
from app.services.auth import create_access_token, hash_password, verify_password
from app.services.cache import cache_get, cache_set
from app.services.payments import init_payment

router = APIRouter(prefix='/api')


@router.post('/auth/register', response_model=UserOut)
def register(payload: UserCreate, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == payload.email).first():
        raise HTTPException(status_code=400, detail='Email already exists')
    user = User(email=payload.email, password_hash=hash_password(payload.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.post('/auth/login', response_model=TokenOut)
def login(payload: UserCreate, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail='Invalid credentials')
    return {'access_token': create_access_token(user.email)}


@router.get('/products', response_model=list[ProductOut])
def list_products(
    q: str = Query(default=''),
    category: str = Query(default=''),
    limit: int = Query(default=24, le=100),
    db: Session = Depends(get_db),
):
    cache_key = f'products:{q}:{category}:{limit}'
    cached = cache_get(cache_key)
    if cached:
        return cached

    query = db.query(Product)
    if q:
        query = query.filter(or_(Product.name.ilike(f'%{q}%'), Product.description.ilike(f'%{q}%')))
    if category:
        query = query.filter(Product.category.ilike(f'%{category}%'))

    data = query.order_by(Product.id.desc()).limit(limit).all()
    serialized = [ProductOut.model_validate(p).model_dump() for p in data]
    cache_set(cache_key, serialized)
    return serialized


@router.get('/products/{product_id}', response_model=ProductOut)
def get_product(product_id: int, db: Session = Depends(get_db)):
    item = db.query(Product).filter(Product.id == product_id).first()
    if not item:
        raise HTTPException(status_code=404, detail='Product not found')
    return item


@router.get('/recommendations/{product_id}', response_model=list[ProductOut])
def recommendations(product_id: int, db: Session = Depends(get_db)):
    source = db.query(Product).filter(Product.id == product_id).first()
    if not source:
        return []
    return (
        db.query(Product)
        .filter(Product.category == source.category, Product.id != source.id)
        .order_by(Product.rating.desc())
        .limit(4)
        .all()
    )


@router.post('/payments/checkout', response_model=CheckoutResponse)
def checkout(payload: CheckoutRequest):
    try:
        return init_payment(payload.gateway, payload.amount, payload.currency)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@router.get('/orders/me', response_model=list[OrderOut])
def my_orders(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Order).filter(Order.user_id == user.id).order_by(Order.id.desc()).all()


@router.post('/orders', response_model=OrderOut)
def create_order(payload: OrderCreate, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    order = Order(user_id=user.id, total=payload.total, payment_method=payload.payment_method)
    db.add(order)
    db.commit()
    db.refresh(order)
    return order


@router.post('/admin/products', response_model=ProductOut)
def admin_create_product(payload: ProductCreate, _: User = Depends(require_admin), db: Session = Depends(get_db)):
    p = Product(**payload.model_dump())
    db.add(p)
    db.commit()
    db.refresh(p)
    return p


@router.get('/admin/orders', response_model=list[OrderOut])
def admin_orders(_: User = Depends(require_admin), db: Session = Depends(get_db)):
    return db.query(Order).order_by(Order.id.desc()).all()


@router.get('/admin/users', response_model=list[UserOut])
def admin_users(_: User = Depends(require_admin), db: Session = Depends(get_db)):
    return db.query(User).order_by(User.id.desc()).all()
