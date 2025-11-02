# backend/app/crud/crud_provisioned_account.py
from sqlalchemy.orm import Session

from app.models.provisioned_account import ProvisionedAccount, AccountStatus
from app.models.employee import Employee

def create_initial_account_record(
    db: Session, *, employee_id: int, service_name: str
) -> ProvisionedAccount:
    """
    Creates an initial record for an account to be provisioned, with PENDING status.
    """
    db_account = ProvisionedAccount(
        employee_id=employee_id,
        service_name=service_name,
        status=AccountStatus.PENDING
    )
    db.add(db_account)
    db.commit()
    db.refresh(db_account)
    return db_account

def update_account_as_provisioned(
    db: Session, *, account_id: int, username: str, temp_password: str
) -> ProvisionedAccount:
    """
    Updates an account record to PROVISIONED status with generated credentials.
    """
    db_account = db.query(ProvisionedAccount).filter(ProvisionedAccount.id == account_id).first()
    if db_account:
        db_account.status = AccountStatus.PROVISIONED
        db_account.username = username
        db_account.initial_password = temp_password
        db.commit()
        db.refresh(db_account)
    return db_account

def update_account_as_failed(db: Session, *, account_id: int) -> ProvisionedAccount:
    """
    Updates an account record to FAILED status.
    """
    db_account = db.query(ProvisionedAccount).filter(ProvisionedAccount.id == account_id).first()
    if db_account:
        db_account.status = AccountStatus.FAILED
        db.commit()
        db.refresh(db_account)
    return db_account

def get_account_by_service(
    db: Session, *, employee_id: int, service_name: str
) -> ProvisionedAccount | None:
    """
    Retrieves a provisioned account for a specific employee and service.
    """
    return (
        db.query(ProvisionedAccount)
        .filter(
            ProvisionedAccount.employee_id == employee_id,
            ProvisionedAccount.service_name.ilike(f"%{service_name}%") # Case-insensitive search
        )
        .first()
    )