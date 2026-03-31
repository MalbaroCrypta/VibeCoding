from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', extra='ignore')

    app_env: str = 'dev'
    database_url: str
    redis_url: str
    jwt_secret: str
    stripe_secret_key: str = ''
    paypal_client_id: str = ''
    paypal_secret: str = ''
    crypto_wallet_btc: str = ''
    crypto_wallet_eth: str = ''


settings = Settings()
