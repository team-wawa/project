-- 2026-12-07 익명 로그인·알림 준비용 칸 추가 (#31)
-- 이미 만들어진 Supabase DB에 적용하는 변경 SQL입니다.
-- Supabase SQL Editor > New query 에 이 파일 내용만 붙여넣고 Run
-- if not exists / if exists 를 붙여서 여러 번 실행해도 에러가 나지 않습니다.

-- 1. captures: 입력 방식·원문·AI 원본
alter table captures add column if not exists input_type text not null default 'image';
alter table captures add column if not exists raw_text text;
alter table captures add column if not exists ai_raw jsonb;

-- 2. actions: 사용자·상태·알림
alter table actions add column if not exists user_id uuid;
alter table actions add column if not exists status text not null default 'todo';
alter table actions add column if not exists notify_at timestamptz;
alter table actions add column if not exists notified_at timestamptz;
alter table actions add column if not exists edited_by_user boolean not null default false;

-- 3. is_done → status 로 옮기고 is_done 삭제 (is_done 을 쓰는 코드는 없음)
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_name = 'actions' and column_name = 'is_done'
  ) then
    update actions set status = 'done' where is_done;
    alter table actions drop column is_done;
  end if;
end $$;

-- 4. 이미 저장된 행동에 캡처 주인 채우기 (지금은 모두 비어 있어서 실제로 바뀌는 건 없음)
update actions a
set user_id = c.user_id
from captures c
where a.capture_id = c.id and a.user_id is null;

-- 5. 인덱스
drop index if exists actions_datetime_idx;
create index if not exists actions_user_datetime_idx on actions (user_id, datetime);
create index if not exists actions_notify_idx on actions (notify_at)
  where notified_at is null and status = 'todo';
create index if not exists captures_user_idx on captures (user_id, created_at);
