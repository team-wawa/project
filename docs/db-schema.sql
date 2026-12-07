-- Supabase 테이블 생성 SQL
-- Supabase 대시보드 > SQL Editor > New query 에 붙여넣고 Run
-- 구조를 바꾸면 이 파일도 같이 수정해서 커밋합니다.

-- 캡처 원본 1장
create table captures (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,                          -- 로그인 붙이면 사용 (지금은 비워둠)
  image_path text,                       -- Storage에 저장한 이미지 경로
  category text,                         -- notice, chat, gifticon, ticket, place, other
  title text,
  summary text,
  organizer text,
  area_tag text,                         -- 동네 이름 (예: 성수). place 캡처 등
  warnings jsonb not null default '[]',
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
  capacity integer,                      -- 참여 가능 인원 (공유하는 사람이 입력, 없으면 null)
  created_at timestamptz not null default now()
);

-- 날짜순 조회를 빠르게
create index actions_datetime_idx on actions (datetime);

-- 보안: 백엔드 비밀 키 말고는 읽고 쓰지 못하게 잠그기
alter table captures enable row level security;
alter table actions enable row level security;