"""API 키가 없을 때 돌려주는 예시 데이터. 프론트는 이걸로 화면을 먼저 만들 수 있다."""

MOCK_RESULT = {
    "source": {
        "category": "notice",
        "title": "겨울 캠프 참가자 모집",
        "summary": "12월 20일 겨울 캠프 참가자 모집. 신청 후 참가비 입금 필요.",
        "organizer": "컴퓨터공학과 학생회",
        "area_tag": None,
    },
    "actions": [
        {
            "action_type": "submission",
            "title": "참가 신청하기",
            "datetime": "2026-12-05T18:00:00+09:00",
            "all_day": False,
            "location": None,
            "evidence": "신청 기간: ~12/5(토) 18시까지 구글폼 제출",
            "confidence": "high",
            "lead_time_minutes": 1440,
            "lead_time_reason": "구글폼 작성에 시간이 걸릴 수 있어 하루 전 알림",
            "quick_actions": [
                {"type": "link", "label": "신청서 열기", "value": "https://forms.gle/example"}
            ],
            "requirements": [],
        },
        {
            "action_type": "payment",
            "title": "참가비 입금하기",
            "datetime": "2026-12-07T23:59:00+09:00",
            "all_day": False,
            "location": None,
            "evidence": "참가비 3만원은 12/7까지 아래 계좌로 입금해 주세요",
            "confidence": "medium",
            "lead_time_minutes": 1440,
            "lead_time_reason": "입금은 하루 전 알림",
            "quick_actions": [
                {"type": "copy", "label": "계좌번호 복사", "value": "예시은행 000-00-000000 학생회"}
            ],
            "requirements": ["참가비 30,000원"],
        },
        {
            "action_type": "refund",
            "title": "환불 신청 마감 확인하기",
            "datetime": "2026-12-15T23:59:00+09:00",
            "all_day": False,
            "location": None,
            "evidence": "환불은 행사 5일 전까지 가능합니다",
            "confidence": "medium",
            "lead_time_minutes": 2880,
            "lead_time_reason": "참석 여부를 정할 시간이 필요해 2일 전 알림",
            "quick_actions": [],
            "requirements": [],
        },
        {
            "action_type": "event",
            "title": "겨울 캠프 참석하기",
            "datetime": "2026-12-20T09:00:00+09:00",
            "all_day": False,
            "location": "공대 4호관 앞",
            "evidence": "일시: 12월 20일(일) 오전 9시, 공대 4호관 앞 집결",
            "confidence": "high",
            "lead_time_minutes": 1440,
            "lead_time_reason": "짐을 챙길 수 있게 하루 전 알림",
            "quick_actions": [],
            "requirements": ["신분증 지참"],
        },
    ],
    "warnings": ["입금 기한에 시간이 없어 23:59로 설정했어요."],
}
