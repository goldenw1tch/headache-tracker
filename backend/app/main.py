from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from collections import Counter
from . import models, schemas
from .database import engine, SessionLocal
from fastapi.middleware.cors import CORSMiddleware
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Headache Tracker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/entries", response_model=schemas.HeadacheResponse)
def create_entry(entry: schemas.HeadacheCreate, db: Session = Depends(get_db)):
    db_entry = models.HeadacheEntry(**entry.model_dump())
    db.add(db_entry)
    db.commit()
    db.refresh(db_entry)
    return db_entry

@app.get("/entries", response_model=list[schemas.HeadacheResponse])
def get_entries(db: Session = Depends(get_db)):
    return db.query(models.HeadacheEntry).order_by(models.HeadacheEntry.created_at.desc()).all()

@app.delete("/entries/{entry_id}")
def delete_entry(entry_id: int, db: Session = Depends(get_db)):
    entry = db.query(models.HeadacheEntry).filter(models.HeadacheEntry.id == entry_id).first()
    if not entry:
        raise HTTPException(status_code=404, detail="Entry not found")
    db.delete(entry)
    db.commit()
    return {"message": "Entry deleted successfully"}

@app.get("/stats/summary", response_model=schemas.StatsSummary)
def get_stats(db: Session = Depends(get_db)):
    entries = db.query(models.HeadacheEntry).all()
    if not entries:
        return {
            "total_entries": 0, "total_this_month": 0, "average_intensity": 0,
            "top_triggers": [], "by_date": [], "recommendation": "Добавьте первую запись, чтобы увидеть статистику."
        }

    total_entries = len(entries)
    avg_intensity = sum(e.intensity for e in entries) / total_entries
    
    now = datetime.utcnow()
    this_month = sum(1 for e in entries if e.created_at.month == now.month and e.created_at.year == now.year)

    all_triggers = [trigger for e in entries if e.triggers for trigger in e.triggers]
    trigger_counts = Counter(all_triggers).most_common(3)
    top_triggers = [{"trigger": t[0], "count": t[1]} for t in trigger_counts]

    daily_data = {}
    for e in entries:
        date_str = e.created_at.strftime("%Y-%m-%d")
        if date_str not in daily_data:
            daily_data[date_str] = []
        daily_data[date_str].append(e.intensity)
    
    by_date = []
    for date_str, intensities in sorted(daily_data.items()):
        by_date.append({"date": date_str, "avg_intensity": sum(intensities) / len(intensities)})

    recommendation = "Продолжайте вести дневник!"
    if top_triggers:
        main_trigger = top_triggers[0]["trigger"].lower()
        if "стресс" in main_trigger:
            recommendation = "Ваш главный триггер — стресс. Попробуйте дыхательные практики или выделите время на отдых."
        elif "недосып" in main_trigger or "сон" in main_trigger:
            recommendation = "Ваш главный триггер — недосып. Постарайтесь ложиться спать на 30-60 минут раньше."
        elif "кофе" in main_trigger:
            recommendation = "Ваш главный триггер — кофеин. Попробуйте сократить потребление кофе во второй половине дня."
        elif "погода" in main_trigger:
            recommendation = "Ваш главный триггер — погода. Старайтесь больше отдыхать в дни резких перепадов давления."
        elif "голод" in main_trigger:
            recommendation = "Ваш главный триггер — голод. Не забывайте про регулярные перекусы."
        elif "экран" in main_trigger or "телефон" in main_trigger:
            recommendation = "Ваш главный триггер — экран. Делайте перерывы каждые 40 минут и используйте увлажняющие капли."

    return {
        "total_entries": total_entries,
        "total_this_month": this_month,
        "average_intensity": round(avg_intensity, 1),
        "top_triggers": top_triggers,
        "by_date": by_date,
        "recommendation": recommendation
    }

# --- ЭНДПОИНТЫ ДЛЯ ЛЕКАРСТВ ---
@app.post("/medications", response_model=schemas.MedicationResponse)
def create_medication(med: schemas.MedicationCreate, db: Session = Depends(get_db)):
    db_med = models.MedicationEntry(**med.model_dump())
    db.add(db_med)
    db.commit()
    db.refresh(db_med)
    return db_med

@app.get("/medications", response_model=list[schemas.MedicationResponse])
def get_medications(db: Session = Depends(get_db)):
    return db.query(models.MedicationEntry).order_by(models.MedicationEntry.created_at.desc()).all()

@app.delete("/medications/{med_id}")
def delete_medication(med_id: int, db: Session = Depends(get_db)):
    med = db.query(models.MedicationEntry).filter(models.MedicationEntry.id == med_id).first()
    if not med:
        raise HTTPException(status_code=404, detail="Medication not found")
    db.delete(med)
    db.commit()
    return {"message": "Medication deleted"}

# --- ЭНДПОИНТЫ ДЛЯ ЗАМЕТОК ---
@app.post("/notes", response_model=schemas.NoteResponse)
def create_note(note: schemas.NoteCreate, db: Session = Depends(get_db)):
    db_note = models.NoteEntry(**note.model_dump())
    db.add(db_note)
    db.commit()
    db.refresh(db_note)
    return db_note

@app.get("/notes", response_model=list[schemas.NoteResponse])
def get_notes(db: Session = Depends(get_db)):
    return db.query(models.NoteEntry).order_by(models.NoteEntry.created_at.desc()).all()

@app.delete("/notes/{note_id}")
def delete_note(note_id: int, db: Session = Depends(get_db)):
    note = db.query(models.NoteEntry).filter(models.NoteEntry.id == note_id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found")
    db.delete(note)
    db.commit()
    return {"message": "Note deleted"}