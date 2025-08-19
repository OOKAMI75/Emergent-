from pydantic import BaseModel, Field
from datetime import datetime
from typing import List, Optional
import uuid

class Phone(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    phone_id: int
    name: str
    tagline: str
    price: str
    image: str
    colors: List[str]
    key_features: List[str]
    is_active: bool = True
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class PhoneCreate(BaseModel):
    phone_id: int
    name: str
    tagline: str
    price: str
    image: str
    colors: List[str]
    key_features: List[str]
    is_active: Optional[bool] = True
    order: Optional[int] = 0