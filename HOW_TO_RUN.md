# 실행 방법

백엔드와 프론트엔드를 **터미널 2개**에서 각각 실행합니다.

## 백엔드 (FastAPI)

```bash
cd backend

# 가상환경 만들기 (처음 한 번)
python -m venv .venv

# 가상환경 켜기
# Windows
.venv\Scripts\activate
# Mac
source .venv/bin/activate

# 패키지 설치 (처음 한 번, requirements.txt 바뀌면 다시)
pip install -r requirements.txt

# .env 만들기 (처음 한 번)
# .env.example 을 복사해서 이름을 .env 로 바꾸고 GEMINI_API_KEY 를 넣습니다.
# 키를 비워두면 AI 대신 예시 데이터가 나옵니다.

# 서버 실행
uvicorn app.main:app --reload
```

- http://localhost:8000/health → `{"status":"ok"}` 가 보이면 성공
- http://localhost:8000/docs → API 문서. 여기서 이미지를 올려 `/analyze` 를 바로 테스트할 수 있습니다.

### 테스트

AI를 부르지 않고 후처리 코드만 확인합니다. (가상환경을 켠 상태에서)

```bash
cd backend
python -m unittest discover -s tests
```

## 프론트엔드 (React + Vite)

```bash
cd frontend

# 패키지 설치 (처음 한 번, package.json 바뀌면 다시)
npm install

# .env 만들기 (처음 한 번): .env.example 을 복사해서 .env 로 이름 변경

# 실행
npm run dev
```

- http://localhost:5173 접속 → 스크린샷 선택 → 분석하기

## 폴더 구조

```
backend/
├── app/
│   ├── main.py            서버 시작점, /health
│   ├── config.py          .env 설정 읽기
│   ├── prompts.py         AI 지시문 (docs/ai-output-format.md 와 같이 수정)
│   ├── schemas.py         AI 응답 JSON 모양 (prompts.py 와 같이 수정)
│   ├── routers/
│   │   └── analyze.py     POST /analyze
│   └── services/
│       ├── ai.py          AI 호출 + 후처리 (기본값, 날짜·계좌번호 검사, 재시도)
│       ├── db.py          분석 결과를 Supabase 에 저장
│       └── mock.py        키 없을 때 쓰는 예시 데이터
├── tests/
│   └── test_postprocess.py  후처리 테스트
└── requirements.txt

frontend/
└── src/
    ├── api/          서버 호출 (나중에 앱으로 옮길 때 그대로 복사)
    ├── hooks/        데이터 불러오기·상태 관리
    ├── utils/        날짜 계산 등
    ├── components/   화면 (앱으로 옮기면 여기만 다시 만듦)
    └── App.jsx
```
