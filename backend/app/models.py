from sqlalchemy import Column, Integer, String, DateTime, JSON, Boolean
from datetime import datetime
from .database import Base

class HeadacheEntry(Base):
    __tablename__ = "headache_entries"

    id = Column(Integer, primary_key=True, index=True)
    intensity = Column(Integer, nullable=False)  # от 1 до 10
    triggers = Column(JSON, nullable=True)       # список триггеров
    comment = Column(String, nullable=True)      # комментарий
    created_at = Column(DateTime, default=datetime.utcnow)

class MedicationEntry(Base):
    __tablename__ = "medication_entries"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    helped = Column(Boolean, default=False)
    effect_time = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)  # Название лекарства
    helped = Column(Boolean, default=False) # Помогло или нет
    created_at = Column(DateTime, default=datetime.utcnow)

class NoteEntry(Base):
    __tablename__ = "note_entries"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String, nullable=False)   # Текст заметки
    created_at = Column(DateTime, default=datetime.utcnow)