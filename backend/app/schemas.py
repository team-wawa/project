"""AI가 돌려줘야 하는 JSON 모양. docs/ai-output-format.md, prompts.py 와 같이 고칩니다."""

from typing import Literal, Optional

from pydantic import BaseModel


class QuickAction(BaseModel):
    type: Literal["link", "copy", "call"]
    label: str
    value: str


class Action(BaseModel):
    action_type: Literal[
        "submission",
        "payment",
        "refund",
        "ticketing",
        "event",
        "appointment",
        "expiry",
        "visit",
        "other",
    ]
    title: str
    datetime: Optional[str]  # ISO 8601 문자열. 날짜가 없으면 null
    all_day: bool
    location: Optional[str]
    evidence: str
    confidence: Literal["high", "medium", "low"]
    lead_time_minutes: Optional[int]  # 날짜 없는 행동(visit 등)은 null = 알림 없음
    lead_time_reason: str
    quick_actions: list[QuickAction]
    requirements: list[str]


class Source(BaseModel):
    category: Literal["notice", "chat", "gifticon", "ticket", "place", "other"]
    title: str
    summary: str
    organizer: Optional[str]
    area_tag: Optional[str]  # 동네 이름 (예: 성수). 모르면 null


class AnalyzeResult(BaseModel):
    source: Source
    actions: list[Action]
    warnings: list[str]