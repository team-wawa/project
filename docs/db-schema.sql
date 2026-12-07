-- Supabase 테이블 생성 SQL
-- Supabase 대시보드 > SQL Editor > New query 에 붙여넣고 Run
-- 구조를 바꾸면 이 파일도 같이 수정해서 커밋합니다.

-- 캡처 원본 1장
create table captures (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,                          -- 올린 사람 (Supabase 익명 로그인 사용자 id)
  input_type text not null default 'image', -- image(캡처) / text(붙여넣은 글) / manual(직접 등록한 약속)
  image_path text,                       -- Storage에 저장한 이미지 경로 (input_type이 image일 때)
  raw_text text,                         -- 붙여넣은 원문 (input_type이 text일 때)
  category text,                         -- notice, chat, gifticon, ticket, place, other
  title text,
  summary text,
  organizer text,
  area_tag text,                         -- 동네 이름 (예: 성수). place 캡처 등
  warnings jsonb not null default '[]',
  ai_raw jsonb,                          -- AI가 처음 돌려준 응답 그대로 (디버깅·정확도 평가용)
  created_at timestamptz not null default now()
);

-- 캡처에서 뽑은 행동 여러 개
create table actions (
  id uuid primary key default gen_random_uuid(),
  capture_id uuid not null references captures(id) on delete cascade,
  action_type text not null,             -- submission, payment, refund, ticketing, event, appointment, expiry, visit, other
  title text not null,
  datetime timestamptz,                  -- 날짜 없으면 null
  all_day boolean not null default false,
  location text,
  evidence text,
  confidence text,                       -- high, medium, low
  lead_time_minutes integer,
  lead_time_reason text,
  quick_actions jsonb not null default '[]',
  requirements jsonb not null default '[]',
  is_done boolean not null default false, -- 오늘 할 일 체크박스
  created_at timestamptz not null default now()
);

-- 날짜순 조회를 빠르게
create index actions_datetime_idx on actions (datetime);

-- 보안: 백엔드 비밀 키 말고는 읽고 쓰지 못하게 잠그기
alter table captures enable row level security;
alter table actions enable row level security;