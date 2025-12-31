from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timedelta
from passlib.context import CryptContext
from jose import JWTError, jwt
import httpx

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Configuration
SECRET_KEY = os.environ.get('JWT_SECRET', 'uk-newcomer-guide-secret-key-2025')
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer(auto_error=False)

# Create the main app
app = FastAPI(title="UK Newcomer Guide API")
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# ======================= MODELS =======================

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class GoogleAuthRequest(BaseModel):
    id_token: str
    email: str
    name: str
    picture: Optional[str] = None

class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    name: str
    picture: Optional[str] = None
    auth_provider: str = "email"  # "email" or "google"
    created_at: datetime = Field(default_factory=datetime.utcnow)
    favorites: List[str] = []
    checklist_progress: Dict[str, bool] = {}

class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    picture: Optional[str] = None
    auth_provider: str
    favorites: List[str] = []
    checklist_progress: Dict[str, bool] = {}

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class FavoriteUpdate(BaseModel):
    item_id: str
    action: str  # "add" or "remove"

class ChecklistUpdate(BaseModel):
    item_id: str
    completed: bool

class TaskStepUpdate(BaseModel):
    task_id: str
    step_id: str
    completed: bool

class DocumentMetadata(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    task_id: Optional[str] = None
    step_id: Optional[str] = None
    filename: str
    file_type: str
    description: Optional[str] = None
    cloud_backup_url: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class DocumentCreate(BaseModel):
    task_id: Optional[str] = None
    step_id: Optional[str] = None
    filename: str
    file_type: str
    description: Optional[str] = None
    cloud_backup_url: Optional[str] = None

class ContentSection(BaseModel):
    id: str
    title: str
    category: str
    content: Dict[str, Any]
    links: List[Dict[str, str]] = []
    tips: List[str] = []

# ======================= AUTH HELPERS =======================

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    
    user = await db.users.find_one({"id": user_id})
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return User(**user)

async def get_optional_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        return None
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id:
            user = await db.users.find_one({"id": user_id})
            if user:
                return User(**user)
    except JWTError:
        pass
    return None

# ======================= AUTH ROUTES =======================

@api_router.post("/auth/register", response_model=TokenResponse)
async def register(user_data: UserCreate):
    # Check if user exists
    existing = await db.users.find_one({"email": user_data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create user
    hashed_password = get_password_hash(user_data.password)
    user = User(
        email=user_data.email,
        name=user_data.name,
        auth_provider="email"
    )
    user_dict = user.dict()
    user_dict["hashed_password"] = hashed_password
    
    await db.users.insert_one(user_dict)
    
    # Create token
    access_token = create_access_token(data={"sub": user.id})
    
    return TokenResponse(
        access_token=access_token,
        user=UserResponse(**user.dict())
    )

@api_router.post("/auth/login", response_model=TokenResponse)
async def login(user_data: UserLogin):
    user = await db.users.find_one({"email": user_data.email})
    if not user or not user.get("hashed_password"):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not verify_password(user_data.password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(data={"sub": user["id"]})
    
    return TokenResponse(
        access_token=access_token,
        user=UserResponse(**user)
    )

@api_router.post("/auth/google", response_model=TokenResponse)
async def google_auth(auth_data: GoogleAuthRequest):
    # Check if user exists
    existing = await db.users.find_one({"email": auth_data.email})
    
    if existing:
        # Update existing user
        user = User(**existing)
        access_token = create_access_token(data={"sub": user.id})
    else:
        # Create new user
        user = User(
            email=auth_data.email,
            name=auth_data.name,
            picture=auth_data.picture,
            auth_provider="google"
        )
        await db.users.insert_one(user.dict())
        access_token = create_access_token(data={"sub": user.id})
    
    return TokenResponse(
        access_token=access_token,
        user=UserResponse(**user.dict())
    )

@api_router.get("/auth/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_user)):
    return UserResponse(**current_user.dict())

# ======================= USER DATA ROUTES =======================

@api_router.post("/user/favorites")
async def update_favorites(data: FavoriteUpdate, current_user: User = Depends(get_current_user)):
    if data.action == "add":
        if data.item_id not in current_user.favorites:
            await db.users.update_one(
                {"id": current_user.id},
                {"$push": {"favorites": data.item_id}}
            )
    elif data.action == "remove":
        await db.users.update_one(
            {"id": current_user.id},
            {"$pull": {"favorites": data.item_id}}
        )
    
    updated_user = await db.users.find_one({"id": current_user.id})
    return {"favorites": updated_user.get("favorites", [])}

@api_router.get("/user/favorites")
async def get_favorites(current_user: User = Depends(get_current_user)):
    return {"favorites": current_user.favorites}

@api_router.post("/user/checklist")
async def update_checklist(data: ChecklistUpdate, current_user: User = Depends(get_current_user)):
    await db.users.update_one(
        {"id": current_user.id},
        {"$set": {f"checklist_progress.{data.item_id}": data.completed}}
    )
    
    updated_user = await db.users.find_one({"id": current_user.id})
    return {"checklist_progress": updated_user.get("checklist_progress", {})}

@api_router.get("/user/checklist")
async def get_checklist(current_user: User = Depends(get_current_user)):
    return {"checklist_progress": current_user.checklist_progress}

# ======================= TASK PROGRESS ROUTES =======================

@api_router.post("/user/tasks")
async def update_task_progress(data: TaskStepUpdate, current_user: User = Depends(get_current_user)):
    key = f"task_progress.{data.task_id}.{data.step_id}"
    await db.users.update_one(
        {"id": current_user.id},
        {"$set": {key: data.completed}}
    )
    updated_user = await db.users.find_one({"id": current_user.id})
    return {"task_progress": updated_user.get("task_progress", {})}

@api_router.get("/user/tasks")
async def get_task_progress(current_user: User = Depends(get_current_user)):
    user = await db.users.find_one({"id": current_user.id})
    return {"task_progress": user.get("task_progress", {})}

# ======================= DOCUMENT ROUTES =======================

@api_router.post("/user/documents")
async def save_document_metadata(data: DocumentCreate, current_user: User = Depends(get_current_user)):
    doc = DocumentMetadata(
        user_id=current_user.id,
        task_id=data.task_id,
        step_id=data.step_id,
        filename=data.filename,
        file_type=data.file_type,
        description=data.description,
        cloud_backup_url=data.cloud_backup_url
    )
    await db.documents.insert_one(doc.dict())
    return doc.dict()

@api_router.get("/user/documents")
async def get_documents(current_user: User = Depends(get_current_user)):
    docs = await db.documents.find({"user_id": current_user.id}).to_list(100)
    # Convert ObjectId to string for JSON serialization
    for doc in docs:
        if '_id' in doc:
            doc['_id'] = str(doc['_id'])
    return {"documents": docs}

@api_router.delete("/user/documents/{doc_id}")
async def delete_document(doc_id: str, current_user: User = Depends(get_current_user)):
    result = await db.documents.delete_one({"id": doc_id, "user_id": current_user.id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Document not found")
    return {"message": "Document deleted"}

# ======================= CONTENT ROUTES =======================

@app.get("/")
async def app_root():
    return {"message": "UK Newcomer Guide API", "version": "1.0.0", "status": "running"}

# Root-level health check for Kubernetes deployment
@app.get("/health")
async def root_health_check():
    return {"status": "healthy"}

@api_router.get("/")
async def api_root():
    return {"message": "UK Newcomer Guide API", "version": "1.0.0"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy"}

# ======================= EXTERNAL API PROXIES =======================

@api_router.get("/currency")
async def get_exchange_rates(base: str = "GBP"):
    """Get exchange rates from free API"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"https://api.exchangerate-api.com/v4/latest/{base}",
                timeout=10.0
            )
            if response.status_code == 200:
                return response.json()
            else:
                # Return fallback rates
                return {
                    "base": "GBP",
                    "rates": {
                        "USD": 1.27,
                        "EUR": 1.17,
                        "INR": 105.50,
                        "PKR": 354.00,
                        "NGN": 1980.00,
                        "PHP": 71.50,
                        "BDT": 152.00,
                        "CNY": 9.18,
                        "PLN": 5.05
                    }
                }
    except Exception as e:
        logger.error(f"Currency API error: {e}")
        return {
            "base": "GBP",
            "rates": {
                "USD": 1.27,
                "EUR": 1.17,
                "INR": 105.50,
                "PKR": 354.00,
                "NGN": 1980.00,
                "PHP": 71.50,
                "BDT": 152.00,
                "CNY": 9.18,
                "PLN": 5.05
            }
        }

@api_router.get("/weather")
async def get_weather(city: str = "London"):
    """Get weather from free API"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"https://wttr.in/{city}?format=j1",
                timeout=10.0
            )
            if response.status_code == 200:
                data = response.json()
                current = data.get("current_condition", [{}])[0]
                return {
                    "city": city,
                    "temp_c": current.get("temp_C", "N/A"),
                    "temp_f": current.get("temp_F", "N/A"),
                    "condition": current.get("weatherDesc", [{}])[0].get("value", "N/A"),
                    "humidity": current.get("humidity", "N/A"),
                    "wind_kph": current.get("windspeedKmph", "N/A"),
                    "feels_like_c": current.get("FeelsLikeC", "N/A")
                }
    except Exception as e:
        logger.error(f"Weather API error: {e}")
    
    return {
        "city": city,
        "temp_c": "15",
        "condition": "Partly Cloudy",
        "humidity": "70",
        "error": "Could not fetch live weather"
    }

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
