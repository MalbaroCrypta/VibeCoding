from uuid import uuid4

from app.core.config import settings


def init_payment(gateway: str, amount: float, currency: str = 'USD') -> dict:
    gateway = gateway.lower()
    if gateway not in {'stripe', 'paypal', 'crypto'}:
        raise ValueError('Unsupported gateway')

    if gateway == 'stripe' and not settings.stripe_secret_key:
        ref = f'stripe-sandbox-{uuid4().hex[:10]}'
    elif gateway == 'paypal' and not settings.paypal_client_id:
        ref = f'paypal-sandbox-{uuid4().hex[:10]}'
    elif gateway == 'crypto':
        ref = f'crypto-{currency}-{uuid4().hex[:10]}'
    else:
        ref = f'{gateway}-{uuid4().hex[:10]}'

    return {'provider_reference': ref, 'status': f'initialized:{amount:.2f}:{currency}'}
