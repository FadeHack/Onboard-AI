# backend/app/models/provisioned_account.py
from sqlalchemy import Column, Integer, String, ForeignKey, Enum
from sqlalchemy.orm import relationship
import enum

from app.db.base_class import Base

class AccountStatus(enum.Enum):
    PENDING = "pending"
    PROVISIONED = "provisioned"
    FAILED = "failed"

class ProvisionedAccount(Base):
    __tablename__ = "provisioned_accounts"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id"), nullable=False)
    service_name = Column(String, nullable=False, index=True) # e.g., "GitHub", "Jira"
    status = Column(Enum(AccountStatus), nullable=False, default=AccountStatus.PENDING)
    
    # In a real system, you would encrypt these fields. For the prototype, plaintext is fine.
    username = Column(String)
    initial_password = Column(String, nullable=True) # To store a generated temp password
    
    employee = relationship("Employee", back_populates="provisioned_accounts")