from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional

class HeadacheCreate(BaseModel):
    intensity: int
    triggers: List[str] = []
    comment: Optional[str] = None

class HeadacheResponse(HeadacheCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional

class HeadacheCreate(BaseModel):
    intensity: int
    triggers: List[str] = []
    comment: Optional[str] = None

class HeadacheResponse(HeadacheCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class TriggerStat(BaseModel):
    trigger: str
    count: int

class DailyStat(BaseModel):
    date: str
    avg_intensity: float

class StatsSummary(BaseModel):
    total_entries: int
    total_this_month: int
    average_intensity: float
    top_triggers: List[TriggerStat]
    by_date: List[DailyStat]
    recommendation: Optional[str] = None

class MedicationCreate(BaseModel):
    name: str
    helped: bool = False
    effect_time: Optional[str] = None

class MedicationResponse(MedicationCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class NoteCreate(BaseModel):
    text: str

class NoteResponse(NoteCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True