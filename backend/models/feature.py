from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional
import uuid

class Feature(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    feature_id: int
    icon: str
    title: str
    description: str
    is_active: bool = True
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class FeatureCreate(BaseModel):
    feature_id: int
    icon: str
    title: str
    description: str
    is_active: Optional[bool] = True
    order: Optional[int] = 0