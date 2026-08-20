from datetime import date
from typing import Literal

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="ClimbUp API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:4173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ProfileInput(BaseModel):
    nickname: str = Field(min_length=1, max_length=80)
    gender: Literal["男", "女", "不公开"] = "不公开"
    university: str
    major: str
    cohort: int = Field(ge=2000, le=2100)
    grade: Literal["大一", "大二", "大三", "大四"]
    directions: list[Literal["继续深造", "直接就业", "暂未决定"]]


MOCK_UNIVERSITIES = [
    {"name": "华东理工大学", "tier": "双一流", "has_recommendation": True},
    {"name": "上海交通大学", "tier": "985", "has_recommendation": True},
    {"name": "同济大学", "tier": "985", "has_recommendation": True},
]

MOCK_JOBS = [
    {"company": "腾讯", "role": "算法工程师", "salary": "25–42K · 16薪", "match": 88},
    {"company": "字节跳动", "role": "后端开发工程师", "salary": "24–40K · 15薪", "match": 83},
]


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "service": "climbup-api"}


@app.get("/api/universities")
def universities(q: str = Query(default="", max_length=80)) -> list[dict]:
    return [item for item in MOCK_UNIVERSITIES if q.lower() in item["name"].lower()]


@app.get("/api/jobs")
def jobs(major: str = "计算机科学与技术") -> dict:
    return {"major": major, "items": MOCK_JOBS, "source": "mock"}


@app.post("/api/plans/generate")
def generate_plan(profile: ProfileInput) -> dict:
    return {
        "profile": profile.model_dump(),
        "generated_on": date.today().isoformat(),
        "summary": {
            "strengths": ["学业基础扎实", "方向选择空间较大"],
            "risks": ["科研与职业体验仍需补齐"],
        },
        "timeline": [
            {"period": "2026-2027", "theme": "基础能力建设"},
            {"period": "2027-2028", "theme": "科研 / 项目 / 实习验证"},
            {"period": "2028-2029", "theme": "申请与求职准备"},
            {"period": "2029-2030", "theme": "录取 / Offer 与毕业衔接"},
        ],
    }
