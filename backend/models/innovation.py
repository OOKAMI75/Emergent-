from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional
import uuid

class Innovation(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    order: int = 0
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class InnovationCreate(BaseModel):
    title: str
    description: str
    order: Optional[int] = 0
    is_active: Optional[bool] = True