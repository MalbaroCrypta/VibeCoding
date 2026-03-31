from fastapi import Depends, Header, HTTPException
from jose import JWTError, jwt
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.session import get_db
from app.models.models import User


def get_current_user(authorization: str = Header(default=''), db: Session = Depends(get_db)) -> User:
    if not authorization.startswith('Bearer '):
        raise HTTPException(status_code=401, detail='Missing token')

    token = authorization.replace('Bearer ', '')
    try:
        payload = jwt.decode(token, settings.jwt_secret, algorithms=['HS256'])
        email = payload.get('sub')
    except JWTError as exc:
        raise HTTPException(status_code=401, detail='Invalid token') from exc

    user = db.query(User).filter(User.email == email).first()
    if not user:
        raise HTTPException(status_code=401, detail='User not found')
    return user


def require_admin(user: User = Depends(get_current_user)) -> User:
    if not user.is_admin:
        raise HTTPException(status_code=403, detail='Admin required')
    return user
