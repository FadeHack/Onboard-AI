# backend/app/schemas/provisioned_account.py
from pydantic import BaseModel, ConfigDict
from app.models.provisioned_account import AccountStatus

class ProvisionedAccountBase(BaseModel):
    service_name: str
    username: str | None = None

class ProvisionedAccount(ProvisionedAccountBase):
    id: int
    employee_id: int
    status: AccountStatus
    model_config = ConfigDict(from_attributes=True)