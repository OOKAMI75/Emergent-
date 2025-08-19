from pydantic import BaseModel, Field
from datetime import datetime
from typing import Dict, Optional
import uuid

class SpecificationDetail(BaseModel):
    display: str
    processor: str
    memory: str
    camera: str
    battery: str
    os: str

class Specification(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    model: str
    specs: SpecificationDetail
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class SpecificationCreate(BaseModel):
    model: str
    specs: SpecificationDetail