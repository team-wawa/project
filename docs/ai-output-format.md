# AI 분석 결과 데이터 형식

스크린샷 한 장을 AI가 분석하면 아래 JSON 형식으로 돌려줍니다.
**프론트와 백엔드는 이 문서를 기준으로 작업합니다.** 형식을 바꿀 때는 Issue를 만들고 팀 전체에 공유한 뒤 이 문서부터 수정합니다.

---

## 핵심 개념

캡처 한 장 = **원본(source) 1개** + **행동(actions) 여러 개**

공지 하나에 날짜가 4개 있으면 행동도 4개가 나옵니다.
날짜가 아니라 **"사용자가 해야 할 일"** 단위로 쪼개는 것이 핵심입니다.

```
[원본] 겨울 캠프 참가자 모집 공지
  ├─ 행동 1: 참가 신청하기      12/5 18:00까지
  ├─ 행동 2: 참가비 입금하기    12/7 23:59까지
  ├─ 행동 3: 환불 신청 마감     12/15
  └─ 행동 4: 캠프 참석하기      12/20 09:00
```

---

## 전체 구조

```json
{
  "source": {
    "category": "notice",
    "title": "겨울 캠프 참가자 모집",
    "summary": "12월 20일 겨울 캠프 참가자 모집. 신청 후 참가비 입금 필요.",
    "organizer": "컴퓨터공학과 학생회"
  },
  "actions": [
    {
      "action_type": "submission",
      "title": "참가 신청하기",
      "datetime": "2026-12-05T18:00:00+09:00",
      "all_day": false,
      "location": null,
      "evidence": "신청 기간: ~12/5(금) 18시까지 구글폼 제출",
      "confidence": "high",
      "lead_time_minutes": 1440,
      "lead_time_reason": "구글폼 작성에 시간이 걸릴 수 있어 하루 전 알림",
      "quick_actions": [
        { "type": "link", "label": "신청서 열기", "value": "https://forms.gle/xxxx" }
      ],
      "requirements": []
    },
    {
      "action_type": "payment",
      "title": "참가비 입금하기",
      "datetime": "2026-12-07T23:59:00+09:00",
      "all_day": false,
      "location": null,
      "evidence": "참가비 3만원은 12/7까지 아래 계좌로 입금해 주세요",
      "confidence": "medium",
      "lead_time_minutes": 1440,
      "lead_time_reason": "입금은 하루 전 알림",
      "quick_actions": [
        { "type": "copy", "label": "계좌번호 복사", "value": "제주은행 000-00-000000 학생회" }
      ],
      "requirements": ["참가비 30,000원"]
    }
  ],
  "warnings": [
    "입금 기한에 시간이 없어 23:59로 설정했어요."
  ]
}
```

---

## 필드 설명

### source (원본 정보)

| 필드 | 타입 | 설명 |
|---|---|---|
| `category` | string | 캡처 종류. `notice`(공지), `chat`(대화·약속), `gifticon`(기프티콘·쿠폰), `ticket`(예매·티켓팅), `other` |
| `title` | string | 원본 제목 (AI가 요약해서 만듦) |
| `summary` | string | 한두 문장 요약 |
| `organizer` | string \| null | 주최·보낸 사람·브랜드. 없으면 `null` |

### actions (해야 할 행동 목록)

| 필드 | 타입 | 설명 |
|---|---|---|
| `action_type` | string | 행동 종류. 아래 표 참고 |
| `title` | string | "~하기" 형태의 짧은 행동 이름 (예: `참가비 입금하기`) |
| `datetime` | string \| null | 날짜·시각. ISO 8601 형식, 한국 시간(`+09:00`). 날짜를 못 찾으면 `null` |
| `all_day` | boolean | 시각 없이 날짜만 있으면 `true` |
| `location` | string \| null | 장소. 없으면 `null` |
| `evidence` | string | **판단 근거가 된 원문 문장**. 원문 그대로 |
| `confidence` | string | `high` / `medium` / `low`. `low`, `medium`은 화면에서 노란색으로 표시 |
| `lead_time_minutes` | number | 며칠·몇 분 전에 알릴지 (분 단위). 아래 기본값 표 참고 |
| `lead_time_reason` | string | 그 시간 전에 알리는 이유 (화면에 보여줌) |
| `quick_actions` | array | 바로 실행 버튼 목록. 없으면 `[]` |
| `requirements` | array of string | 준비물·조건 (예: `신분증 지참`, `선착순 30명`). 없으면 `[]` |

### action_type 종류

| 값 | 의미 | 예시 |
|---|---|---|
| `submission` | 제출·신청 마감 | 서류 제출, 구글폼 신청 |
| `payment` | 입금·결제 기한 | 참가비 입금, 회비 |
| `refund` | 환불·취소 마감 | 환불 가능 기한 |
| `ticketing` | 오픈 시각에 맞춰 해야 하는 것 | 티켓팅, 수강신청, 선착순 오픈 |
| `event` | 참석해야 하는 행사·일정 | 행사일, 시험일 |
| `appointment` | 사람과의 약속 | 카톡으로 잡은 약속 |
| `expiry` | 유효기간 만료 | 기프티콘, 쿠폰 |
| `other` | 그 외 | |

### quick_actions (바로 실행 버튼)

| type | 동작 | value |
|---|---|---|
| `link` | 링크 열기 | URL |
| `copy` | 클립보드 복사 | 복사할 텍스트 (계좌번호, 쿠폰 코드 등) |
| `call` | 전화 걸기 | 전화번호 |

### warnings (주의 사항)

AI가 추정하거나 확신하지 못한 부분을 사용자에게 알려주는 문장 목록. 없으면 `[]`.
예: 연도가 없어 추정한 경우, 시각이 없어 기본값을 넣은 경우, 글씨가 잘려서 읽기 어려운 경우.

---

## 알림 리드타임 기본값

AI가 `lead_time_minutes`를 정하지만, 값이 없거나 이상하면 백엔드가 아래 기본값으로 바꿉니다.

| action_type | 기본 알림 시점 | 분 |
|---|---|---|
| `submission` | 3일 전 | 4320 |
| `payment` | 1일 전 | 1440 |
| `refund` | 2일 전 | 2880 |
| `ticketing` | 10분 전 | 10 |
| `event` | 1일 전 | 1440 |
| `appointment` | 2시간 전 | 120 |
| `expiry` | 3일 전 | 4320 |
| `other` | 1일 전 | 1440 |

---

## 날짜 처리 규칙

- AI에게 **오늘 날짜**를 함께 보내서 "다음 주 금요일", "내일" 같은 표현을 실제 날짜로 바꿉니다.
- 연도가 없으면 오늘 이후 가장 가까운 날짜로 추정하고 `warnings`에 적습니다.
- 마감 기한인데 시각이 없으면 `23:59`, 행사인데 시각이 없으면 `all_day: true`로 둡니다.
- 날짜가 아예 없는 정보(예: 장소만 있는 맛집 캡처)는 `datetime: null`인 행동으로 둡니다.

---

## 백엔드 후처리

AI가 틀린 값을 줘도 백엔드가 한 번 더 걸러냅니다. (`backend/app/services/ai.py`)

| 상황 | 처리 |
|---|---|
| `lead_time_minutes`가 없거나 음수, 1년 초과 | 위 기본값 표의 값으로 바꿈 |
| 날짜가 이미 지났거나 1년 넘게 남음 | `warnings`에 안내 추가, `confidence`를 `low`로 |
| 날짜로 읽을 수 없는 `datetime` | `null`로 바꾸고 `warnings` 추가, `confidence`를 `low`로 |
| 계좌번호 복사 값에 숫자 10~16자리가 이어진 부분이 없음 | `warnings`에 안내 추가, `confidence`를 `low`로 |
| AI 응답이 JSON으로 읽히지 않음 | 1번 다시 시도, 또 실패하면 "분석에 실패했어요" 오류 |

- 종일 일정(`all_day: true`)은 시각이 아니라 날짜만 비교합니다. 오늘 일정은 지난 것으로 보지 않습니다.
- 계좌번호 검사는 `type`이 `copy`이고 `label`에 "계좌"가 들어간 버튼만 봅니다.

---

## AI 프롬프트 (초안)

백엔드 `/analyze`에서 스크린샷과 함께 보내는 지시문입니다. 실제 캡처로 테스트하면서 계속 고칩니다.

```
너는 스크린샷에서 사용자가 해야 할 일을 찾아내는 비서야.
오늘 날짜는 {today}이고, 한국 시간(+09:00) 기준이야.

이미지를 읽고 아래 규칙대로 JSON만 돌려줘. 설명은 쓰지 마.

1. 이미지 속 날짜를 날짜 단위가 아니라 "사용자가 해야 할 행동" 단위로 나눠.
   한 공지에 신청 마감, 입금 기한, 행사일, 환불 마감이 있으면 각각 별도 행동으로 만들어.
2. 각 행동의 title은 "~하기" 형태로 짧게 써.
3. evidence에는 그 행동을 판단한 원문 문장을 그대로 옮겨.
4. 날짜는 ISO 8601 형식으로 쓰고, "내일", "다음 주 금요일" 같은 표현은 오늘 날짜를 기준으로 실제 날짜로 바꿔.
   연도가 없으면 오늘 이후 가장 가까운 날짜로 추정하고 warnings에 적어.
5. 행동마다 준비에 필요한 시간을 생각해서 lead_time_minutes(몇 분 전에 알릴지)와 그 이유를 정해.
   서류 제출처럼 준비가 필요한 건 며칠 전, 티켓팅처럼 정해진 시각에 해야 하는 건 몇 분 전으로.
6. 링크, 계좌번호, 쿠폰 코드, 전화번호가 있으면 관련된 행동의 quick_actions에 넣어.
7. 준비물이나 조건(신분증 지참, 선착순 등)은 requirements에 넣어.
8. 확실하지 않으면 confidence를 low나 medium으로 하고, 이유를 warnings에 적어.
   없는 정보를 지어내지 마. 모르면 null로 둬.
```

> AI API의 **JSON 형식 강제 기능**(응답 스키마 지정)을 같이 쓰면 형식이 깨지는 일이 크게 줄어듭니다.
