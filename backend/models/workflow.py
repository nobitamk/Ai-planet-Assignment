from sqlalchemy import Column, Integer, String, JSON
from core.db import Base

class Workflow(Base):
    __tablename__ = "workflows"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    definition = Column(JSON)  # stores workflow graph JSON
