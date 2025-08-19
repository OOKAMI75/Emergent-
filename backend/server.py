from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime

# Import models
from models.brand import BrandInfo, HeroData
from models.phone import Phone, PhoneCreate
from models.feature import Feature, FeatureCreate
from models.specification import Specification, SpecificationCreate, SpecificationDetail
from models.innovation import Innovation, InnovationCreate

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Seed data function
async def seed_database():
    """Seed the database with initial OKAMI data"""
    
    # Check if data already exists
    brand_count = await db.brand_info.count_documents({})
    if brand_count > 0:
        return  # Data already seeded
    
    # Brand Info
    brand_data = {
        "name": "OKAMI",
        "tagline": "Future. Redefined.",
        "description": "Experience the next generation of mobile technology with OKAMI's revolutionary smartphones.",
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    await db.brand_info.insert_one(brand_data)
    
    # Hero Data
    hero_data = {
        "title": "The Future is Here",
        "subtitle": "Introducing OKAMI X1 Pro",
        "description": "Revolutionary AI-powered photography, quantum-fast processing, and holographic display technology.",
        "cta_text": "Explore Now",
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    await db.hero_data.insert_one(hero_data)
    
    # Phone Models
    phones_data = [
        {
            "phone_id": 1,
            "name": "OKAMI X1 Pro",
            "tagline": "Flagship Redefined",
            "price": "$1,299",
            "image": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=1200&fit=crop",
            "colors": ["Midnight Black", "Arctic White", "Cosmic Blue"],
            "key_features": ["108MP Triple Camera", "6.8\" AMOLED", "5000mAh Battery", "12GB RAM"],
            "is_active": True,
            "order": 1,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "phone_id": 2,
            "name": "OKAMI X1",
            "tagline": "Premium Performance",
            "price": "$899",
            "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=1200&fit=crop",
            "colors": ["Shadow Gray", "Pearl White", "Ocean Blue"],
            "key_features": ["64MP Dual Camera", "6.5\" AMOLED", "4500mAh Battery", "8GB RAM"],
            "is_active": True,
            "order": 2,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "phone_id": 3,
            "name": "OKAMI Z1",
            "tagline": "Essential Innovation",
            "price": "$599",
            "image": "https://images.unsplash.com/photo-1574944985070-8f3ebc6b2c08?w=800&h=1200&fit=crop",
            "colors": ["Space Black", "Pure White", "Forest Green"],
            "key_features": ["48MP Camera", "6.2\" OLED", "4000mAh Battery", "6GB RAM"],
            "is_active": True,
            "order": 3,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]
    await db.phones.insert_many(phones_data)
    
    # Features
    features_data = [
        {
            "feature_id": 1,
            "icon": "Camera",
            "title": "AI-Powered Photography",
            "description": "Revolutionary computational photography with neural processing for studio-quality shots in any condition.",
            "is_active": True,
            "order": 1,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "feature_id": 2,
            "icon": "Cpu",
            "title": "Quantum Processor",
            "description": "Next-gen 3nm chipset delivering unprecedented performance and energy efficiency.",
            "is_active": True,
            "order": 2,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "feature_id": 3,
            "icon": "Zap",
            "title": "HyperCharge Technology",
            "description": "0-100% in 15 minutes with our revolutionary wireless charging technology.",
            "is_active": True,
            "order": 3,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "feature_id": 4,
            "icon": "Shield",
            "title": "Biometric Security",
            "description": "Multi-layer security with advanced facial recognition and ultrasonic fingerprint.",
            "is_active": True,
            "order": 4,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "feature_id": 5,
            "icon": "Globe",
            "title": "5G Ultra Network",
            "description": "Ultra-fast connectivity with support for next-generation 5G networks.",
            "is_active": True,
            "order": 5,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "feature_id": 6,
            "icon": "Sparkles",
            "title": "Holographic Display",
            "description": "Immersive visual experience with our patented holographic display technology.",
            "is_active": True,
            "order": 6,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]
    await db.features.insert_many(features_data)
    
    # Specifications
    spec_data = {
        "model": "OKAMI X1 Pro",
        "specs": {
            "display": "6.8\" Super AMOLED, 3200×1440, 120Hz",
            "processor": "OKAMI Quantum 9000, 3nm",
            "memory": "12GB LPDDR5X RAM, 512GB Storage",
            "camera": "108MP Main + 48MP Ultra-wide + 12MP Telephoto",
            "battery": "5000mAh with 100W HyperCharge",
            "os": "OkamiOS 14 based on Android 14"
        },
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    await db.specifications.insert_one(spec_data)
    
    # Innovations
    innovations_data = [
        {
            "title": "Neural Engine",
            "description": "Dedicated AI chip for computational photography and machine learning tasks.",
            "order": 1,
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "title": "Quantum Glass",
            "description": "Self-healing display technology that repairs micro-scratches automatically.",
            "order": 2,
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "title": "AeroThermal System",
            "description": "Advanced cooling system using graphene and vapor chambers.",
            "order": 3,
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]
    await db.innovations.insert_many(innovations_data)

# API Routes

# Original routes
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Brand & Hero Data
@api_router.get("/brand")
async def get_brand_data():
    try:
        brand = await db.brand_info.find_one({})
        hero = await db.hero_data.find_one({})
        
        if not brand or not hero:
            raise HTTPException(status_code=404, detail="Brand or hero data not found")
        
        return {
            "brand": {
                "name": brand["name"],
                "tagline": brand["tagline"],
                "description": brand["description"]
            },
            "hero": {
                "title": hero["title"],
                "subtitle": hero["subtitle"],
                "description": hero["description"],
                "ctaText": hero["cta_text"]
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Phone Models
@api_router.get("/phones")
async def get_phones():
    try:
        phones = await db.phones.find({"is_active": True}).sort("order", 1).to_list(100)
        
        formatted_phones = []
        for phone in phones:
            formatted_phones.append({
                "id": phone["phone_id"],
                "name": phone["name"],
                "tagline": phone["tagline"],
                "price": phone["price"],
                "image": phone["image"],
                "colors": phone["colors"],
                "keyFeatures": phone["key_features"]
            })
        
        return {
            "phones": formatted_phones,
            "total": len(formatted_phones)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/phones/{phone_id}")
async def get_phone(phone_id: int):
    try:
        phone = await db.phones.find_one({"phone_id": phone_id, "is_active": True})
        
        if not phone:
            raise HTTPException(status_code=404, detail="Phone not found")
        
        return {
            "id": phone["phone_id"],
            "name": phone["name"],
            "tagline": phone["tagline"],
            "price": phone["price"],
            "image": phone["image"],
            "colors": phone["colors"],
            "keyFeatures": phone["key_features"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Features
@api_router.get("/features")
async def get_features():
    try:
        features = await db.features.find({"is_active": True}).sort("order", 1).to_list(100)
        
        formatted_features = []
        for feature in features:
            formatted_features.append({
                "id": feature["feature_id"],
                "icon": feature["icon"],
                "title": feature["title"],
                "description": feature["description"]
            })
        
        return {
            "features": formatted_features
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Specifications
@api_router.get("/specifications")
async def get_specifications():
    try:
        specs = await db.specifications.find().to_list(100)
        
        formatted_specs = {}
        for spec in specs:
            formatted_specs[spec["model"]] = spec["specs"]
        
        return {
            "specifications": formatted_specs
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/specifications/{model}")
async def get_specification(model: str):
    try:
        spec = await db.specifications.find_one({"model": model})
        
        if not spec:
            raise HTTPException(status_code=404, detail="Specifications not found")
        
        return {
            "model": spec["model"],
            "specifications": spec["specs"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Innovations
@api_router.get("/innovations")
async def get_innovations():
    try:
        innovations = await db.innovations.find({"is_active": True}).sort("order", 1).to_list(100)
        
        formatted_innovations = []
        for innovation in innovations:
            formatted_innovations.append({
                "title": innovation["title"],
                "description": innovation["description"]
            })
        
        return {
            "innovations": formatted_innovations
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_db_client():
    await seed_database()
    logger.info("Database seeded successfully")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
