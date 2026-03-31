from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import router
from app.db.base import Base
from app.db.session import engine, SessionLocal
from app.models.models import Product

app = FastAPI(title='VibeCommerce API', version='1.0.0')

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)


@app.on_event('startup')
def startup():
    Base.metadata.create_all(bind=engine)
    seed_if_empty()


@app.get('/health')
def health():
    return {'status': 'ok'}


app.include_router(router)


def seed_if_empty():
    db = SessionLocal()
    try:
        if db.query(Product).count() > 0:
            return
        db.add_all(
            [
                Product(
                    name='Noise Cancelling Headphones',
                    description='Premium ANC wireless headphones.',
                    image_url='https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
                    category='audio',
                    price=199.0,
                    stock=120,
                    rating=4.8,
                ),
                Product(
                    name='Mechanical Keyboard',
                    description='Low-latency RGB mechanical keyboard.',
                    image_url='https://images.unsplash.com/photo-1517336714739-489689fd1ca8',
                    category='accessories',
                    price=129.0,
                    stock=90,
                    rating=4.7,
                ),
                Product(
                    name='4K Monitor 27"',
                    description='Ultra HD monitor for creators.',
                    image_url='https://images.unsplash.com/photo-1527443195645-1133f7f28990',
                    category='displays',
                    price=349.0,
                    stock=35,
                    rating=4.6,
                ),
                Product(
                    name='Smart Watch Pro',
                    description='Health, sport, and productivity tracker.',
                    image_url='https://images.unsplash.com/photo-1510017803434-a899398421b3',
                    category='wearables',
                    price=249.0,
                    stock=50,
                    rating=4.5,
                ),
            ]
        )
        db.commit()
    finally:
        db.close()
