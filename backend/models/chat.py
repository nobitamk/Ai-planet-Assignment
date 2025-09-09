from sqlalchemy import Column, Integer, String, Text
from core.db import Base

class ChatLog(Base):
    __tablename__ = "chatlogs"

    id = Column(Integer, primary_key=True, index=True)
    user_query = Column(Text)
    response = Column(Text)
    workflow_id = Column(Integer)
