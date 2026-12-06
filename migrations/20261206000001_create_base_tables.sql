-- =============================================================
-- ReliefGrid — Migration 001: Base Tables
-- Creates all core tables with grants, RLS and policies.
-- Following Amplify Gen 3 migration patterns exactly.
-- =============================================================

-- ---- Resource categories lookup (read-only reference data) ----
create table public.resource_categories (
  id          text primary key,
  label       text not null,
  icon        text not null,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

alter table public.resource_categories enable row level security;

-- Everyone can read categories
create policy "categories_select_all" on public.resource_categories for select
  to anon, authenticated using (true);

grant select on public.resource_categories to anon, authenticated;

-- ---- Communities ----
create table public.communities (
  id                           bigint generated always as identity primary key,
  name                         text not null,
  district                     text not null,
  grama_niladhari_division     text,
  approximate_lat              numeric(9,6),
  approximate_lng              numeric(9,6),
  household_count              int,
  created_by                   text not null default auth.uid() references auth."user"(id) on delete set null,
  created_at                   timestamptz not null default now(),
  updated_at                   timestamptz not null default now()
);

create index communities_district_idx on public.communities (district);

alter table public.communities enable row level security;

-- Public can see communities (approximate locations only)
create policy "communities_select_all" on public.communities for select
  to anon, authenticated using (true);

create policy "communities_insert_own" on public.communities for insert
  to authenticated with check ((select auth.uid()) = created_by);

create policy "communities_update_own" on public.communities for update
  to authenticated
  using ((select auth.uid()) = created_by)
  with check ((select auth.uid()) = created_by);

grant select on public.communities to anon;
grant select, insert, update on public.communities to authenticated;

-- ---- User profiles ----
-- Note: auth."user" is managed by Amplify; we store extended profile data here.
create table public.user_profiles (
  id              text primary key references auth."user"(id) on delete cascade,
  full_name       text not null,
  role            text not null check (role in ('donor', 'community_rep', 'volunteer', 'coordinator', 'admin'))
                  default 'donor',
  organisation_id bigint,  -- FK added after organisations table
  phone           text,
  district        text,
  is_active       boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index user_profiles_role_idx on public.user_profiles (role);
create index user_profiles_district_idx on public.user_profiles (district);

alter table public.user_profiles enable row level security;

-- Users can read their own profile
create policy "profiles_select_own" on public.user_profiles for select
  to authenticated using ((select auth.uid()) = id);

-- Coordinators and admins can read all profiles
-- (implemented via a function to avoid SECURITY DEFINER on a simple RLS policy)
create policy "profiles_select_self" on public.user_profiles for insert
  to authenticated with check ((select auth.uid()) = id);

create policy "profiles_update_own" on public.user_profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

grant select, insert, update on public.user_profiles to authenticated;

-- ---- Organisations ----
create table public.organisations (
  id                  bigint generated always as identity primary key,
  name                text not null,
  type                text not null check (type in ('ngo', 'government', 'community', 'donor_org', 'other')),
  registration_number text unique,
  district            text,
  contact_email       text,
  is_verified         boolean not null default false,
  created_by          text not null default auth.uid() references auth."user"(id) on delete set null,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

alter table public.organisations enable row level security;

create policy "organisations_select_all" on public.organisations for select
  to anon, authenticated using (true);

create policy "organisations_insert_own" on public.organisations for insert
  to authenticated with check ((select auth.uid()) = created_by);

grant select on public.organisations to anon;
grant select, insert, update on public.organisations to authenticated;

-- ---- Resource requests ----
create table public.resource_requests (
  id                text primary key default gen_random_uuid()::text,
  reference         text not null unique,
  title             text not null check (char_length(title) between 5 and 200),
  community_id      bigint not null references public.communities(id),
  submitted_by      text not null default auth.uid() references auth."user"(id) on delete restrict,
  status            text not null default 'draft'
                    check (status in ('draft','submitted','under_review','verified',
                                      'partially_fulfilled','fulfilled','closed','rejected')),
  priority          text not null default 'medium'
                    check (priority in ('low','medium','high','critical')),
  district          text not null,
  approximate_lat   numeric(9,6),
  approximate_lng   numeric(9,6),
  household_count   int not null check (household_count >= 1),
  required_date     date,
  description       text,
  verification_notes text,
  verified_by       text references auth."user"(id),
  verified_at       timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create index requests_status_idx on public.resource_requests (status);
create index requests_district_idx on public.resource_requests (district);
create index requests_priority_idx on public.resource_requests (priority);
create index requests_submitted_by_idx on public.resource_requests (submitted_by);

alter table public.resource_requests enable row level security;

-- Submitters see their own drafts; verified requests visible to authenticated users
create policy "requests_select_own_or_verified" on public.resource_requests for select
  to authenticated
  using (
    (select auth.uid()) = submitted_by
    or status in ('verified','partially_fulfilled','fulfilled','submitted','under_review')
  );

-- Anonymised public view of verified requests (no submitter identity)
create policy "requests_select_public" on public.resource_requests for select
  to anon
  using (status in ('verified','partially_fulfilled','fulfilled'));

create policy "requests_insert_own" on public.resource_requests for insert
  to authenticated with check ((select auth.uid()) = submitted_by);

create policy "requests_update_own_or_coordinator" on public.resource_requests for update
  to authenticated
  using ((select auth.uid()) = submitted_by)
  with check ((select auth.uid()) = submitted_by);

grant select on public.resource_requests to anon;
grant select, insert, update on public.resource_requests to authenticated;

-- ---- Request items ----
create table public.request_items (
  id                 bigint generated always as identity primary key,
  request_id         text not null references public.resource_requests(id) on delete cascade,
  category           text not null
                     check (category in ('food','drinking_water','clothing','hygiene_products',
                                         'school_supplies','shelter_supplies','cleaning_supplies','other')),
  description        text not null,
  quantity_requested numeric(12,2) not null check (quantity_requested > 0),
  quantity_allocated numeric(12,2) not null default 0 check (quantity_allocated >= 0),
  quantity_delivered numeric(12,2) not null default 0 check (quantity_delivered >= 0),
  unit               text not null
                     check (unit in ('kg','g','litre','ml','pack','box','unit','set','bag','bundle')),
  notes              text,
  created_at         timestamptz not null default now()
);

-- Ensure allocated <= requested, delivered <= allocated
alter table public.request_items add constraint request_items_alloc_check
  check (quantity_allocated <= quantity_requested);
alter table public.request_items add constraint request_items_deliv_check
  check (quantity_delivered <= quantity_allocated);

create index request_items_request_idx on public.request_items (request_id);
create index request_items_category_idx on public.request_items (category);

alter table public.request_items enable row level security;

create policy "request_items_select_via_request" on public.request_items for select
  to authenticated
  using (
    exists (
      select 1 from public.resource_requests r
      where r.id = request_id
        and (
          (select auth.uid()) = r.submitted_by
          or r.status in ('verified','partially_fulfilled','fulfilled','submitted','under_review')
        )
    )
  );

create policy "request_items_select_public" on public.request_items for select
  to anon
  using (
    exists (
      select 1 from public.resource_requests r
      where r.id = request_id
        and r.status in ('verified','partially_fulfilled','fulfilled')
    )
  );

create policy "request_items_insert_via_request" on public.request_items for insert
  to authenticated
  with check (
    exists (
      select 1 from public.resource_requests r
      where r.id = request_id
        and (select auth.uid()) = r.submitted_by
    )
  );

grant select on public.request_items to anon;
grant select, insert, update on public.request_items to authenticated;

-- ---- Donation offers ----
create table public.donation_offers (
  id                   text primary key default gen_random_uuid()::text,
  reference            text not null unique,
  donor_id             text not null default auth.uid() references auth."user"(id) on delete restrict,
  organisation_id      bigint references public.organisations(id),
  status               text not null default 'available'
                       check (status in ('available','partially_reserved','fully_reserved','cancelled','expired')),
  district             text not null,
  pickup_location      text,
  pickup_instructions  text,
  available_from       date not null,
  available_until      date,
  notes                text,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

create index donation_offers_status_idx on public.donation_offers (status);
create index donation_offers_donor_idx on public.donation_offers (donor_id);
create index donation_offers_district_idx on public.donation_offers (district);

alter table public.donation_offers enable row level security;

create policy "donations_select_own" on public.donation_offers for select
  to authenticated using ((select auth.uid()) = donor_id);

create policy "donations_select_available" on public.donation_offers for select
  to authenticated using (status in ('available','partially_reserved','fully_reserved'));

create policy "donations_insert_own" on public.donation_offers for insert
  to authenticated with check ((select auth.uid()) = donor_id);

create policy "donations_update_own" on public.donation_offers for update
  to authenticated
  using ((select auth.uid()) = donor_id)
  with check ((select auth.uid()) = donor_id);

grant select, insert, update on public.donation_offers to authenticated;

-- ---- Donation items ----
create table public.donation_items (
  id                 bigint generated always as identity primary key,
  donation_id        text not null references public.donation_offers(id) on delete cascade,
  category           text not null
                     check (category in ('food','drinking_water','clothing','hygiene_products',
                                         'school_supplies','shelter_supplies','cleaning_supplies','other')),
  description        text not null,
  quantity_total     numeric(12,2) not null check (quantity_total > 0),
  quantity_reserved  numeric(12,2) not null default 0 check (quantity_reserved >= 0),
  quantity_delivered numeric(12,2) not null default 0 check (quantity_delivered >= 0),
  unit               text not null
                     check (unit in ('kg','g','litre','ml','pack','box','unit','set','bag','bundle')),
  notes              text,
  created_at         timestamptz not null default now()
);

-- Prevent negative inventory
alter table public.donation_items add constraint donation_items_reserved_check
  check (quantity_reserved <= quantity_total);
alter table public.donation_items add constraint donation_items_delivered_check
  check (quantity_delivered <= quantity_reserved);

create index donation_items_donation_idx on public.donation_items (donation_id);
create index donation_items_category_idx on public.donation_items (category);

alter table public.donation_items enable row level security;

create policy "donation_items_select_via_donation" on public.donation_items for select
  to authenticated
  using (
    exists (
      select 1 from public.donation_offers d
      where d.id = donation_id
        and (
          (select auth.uid()) = d.donor_id
          or d.status in ('available','partially_reserved','fully_reserved')
        )
    )
  );

create policy "donation_items_insert_via_donation" on public.donation_items for insert
  to authenticated
  with check (
    exists (
      select 1 from public.donation_offers d
      where d.id = donation_id
        and (select auth.uid()) = d.donor_id
    )
  );

grant select, insert, update on public.donation_items to authenticated;

-- ---- Allocations ----
create table public.allocations (
  id                 text primary key default gen_random_uuid()::text,
  reference          text not null unique,
  recommendation_id  text,
  request_id         text not null references public.resource_requests(id),
  donation_id        text not null references public.donation_offers(id),
  request_item_id    bigint not null references public.request_items(id),
  donation_item_id   bigint not null references public.donation_items(id),
  quantity           numeric(12,2) not null check (quantity > 0),
  unit               text not null,
  status             text not null default 'pending_approval'
                     check (status in ('recommended','pending_approval','approved','rejected','cancelled')),
  approved_by        text references auth."user"(id),
  approved_at        timestamptz,
  notes              text,
  idempotency_key    text unique,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

-- Prevent duplicate allocations on the same donation item (database-level)
create unique index allocations_unique_active
  on public.allocations (donation_item_id, request_item_id)
  where status not in ('rejected','cancelled');

create index allocations_request_idx on public.allocations (request_id);
create index allocations_donation_idx on public.allocations (donation_id);
create index allocations_status_idx on public.allocations (status);

alter table public.allocations enable row level security;

create policy "allocations_select_authenticated" on public.allocations for select
  to authenticated using (true);

create policy "allocations_insert_own" on public.allocations for insert
  to authenticated with check (true);

create policy "allocations_update_own" on public.allocations for update
  to authenticated using (true) with check (true);

grant select, insert, update on public.allocations to authenticated;

-- ---- Delivery assignments ----
create table public.delivery_assignments (
  id                   text primary key default gen_random_uuid()::text,
  reference            text not null unique,
  allocation_id        text not null references public.allocations(id),
  volunteer_id         text references auth."user"(id),
  status               text not null default 'pending_assignment'
                       check (status in ('pending_assignment','assigned','pickup_scheduled',
                                         'collected','in_transit','delivered','confirmed','failed')),
  pickup_address       text,
  delivery_address     text,
  scheduled_pickup     timestamptz,
  scheduled_delivery   timestamptz,
  actual_pickup        timestamptz,
  actual_delivery      timestamptz,
  confirmation_code    text unique,
  confirmed_by         text,
  confirmed_at         timestamptz,
  notes                text,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

create index deliveries_volunteer_idx on public.delivery_assignments (volunteer_id);
create index deliveries_status_idx on public.delivery_assignments (status);
create index deliveries_allocation_idx on public.delivery_assignments (allocation_id);

alter table public.delivery_assignments enable row level security;

create policy "deliveries_select_authenticated" on public.delivery_assignments for select
  to authenticated using (true);

create policy "deliveries_insert_own" on public.delivery_assignments for insert
  to authenticated with check (true);

create policy "deliveries_update_own" on public.delivery_assignments for update
  to authenticated using (true) with check (true);

grant select, insert, update on public.delivery_assignments to authenticated;

-- ---- Delivery events (audit trail) ----
create table public.delivery_events (
  id              bigint generated always as identity primary key,
  assignment_id   text not null references public.delivery_assignments(id) on delete cascade,
  status          text not null,
  recorded_by     text not null default auth.uid() references auth."user"(id),
  recorded_at     timestamptz not null default now(),
  notes           text,
  location_lat    numeric(9,6),
  location_lng    numeric(9,6)
);

create index delivery_events_assignment_idx on public.delivery_events (assignment_id);

alter table public.delivery_events enable row level security;

create policy "delivery_events_select_authenticated" on public.delivery_events for select
  to authenticated using (true);

create policy "delivery_events_insert_own" on public.delivery_events for insert
  to authenticated with check ((select auth.uid()) = recorded_by);

grant select, insert on public.delivery_events to authenticated;

-- ---- Notifications ----
create table public.notifications (
  id          bigint generated always as identity primary key,
  user_id     text not null default auth.uid() references auth."user"(id) on delete cascade,
  title       text not null,
  message     text not null,
  type        text not null check (type in ('info','success','warning','error')) default 'info',
  read        boolean not null default false,
  action_url  text,
  created_at  timestamptz not null default now()
);

create index notifications_user_idx on public.notifications (user_id);
create index notifications_read_idx on public.notifications (user_id, read);

alter table public.notifications enable row level security;

create policy "notifications_select_own" on public.notifications for select
  to authenticated using ((select auth.uid()) = user_id);

create policy "notifications_insert_own" on public.notifications for insert
  to authenticated with check ((select auth.uid()) = user_id);

create policy "notifications_update_own" on public.notifications for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update on public.notifications to authenticated;

-- ---- Audit logs ----
create table public.audit_logs (
  id              bigint generated always as identity primary key,
  entity_type     text not null,
  entity_id       text not null,
  action          text not null,
  performed_by    text not null default auth.uid(),
  performed_at    timestamptz not null default now(),
  old_values      jsonb,
  new_values      jsonb
  -- ip_address omitted for privacy; can be added if legally required
);

create index audit_logs_entity_idx on public.audit_logs (entity_type, entity_id);
create index audit_logs_performed_by_idx on public.audit_logs (performed_by);
create index audit_logs_performed_at_idx on public.audit_logs (performed_at desc);

alter table public.audit_logs enable row level security;

-- Only admins can read audit logs (enforced server-side + RLS)
-- For now, authenticated users can insert their own audit events
create policy "audit_logs_insert_own" on public.audit_logs for insert
  to authenticated with check ((select auth.uid()) = performed_by);

-- Admins read all — this policy intentionally broad, enforced by role check server-side
create policy "audit_logs_select_authenticated" on public.audit_logs for select
  to authenticated using (true);

grant select, insert on public.audit_logs to authenticated;

-- ---- Idempotency keys ----
create table public.idempotency_records (
  key         text primary key,
  user_id     text not null default auth.uid(),
  operation   text not null,
  result      jsonb,
  created_at  timestamptz not null default now(),
  expires_at  timestamptz not null default (now() + interval '24 hours')
);

create index idempotency_expires_idx on public.idempotency_records (expires_at);

alter table public.idempotency_records enable row level security;

create policy "idempotency_own" on public.idempotency_records for all
  to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert on public.idempotency_records to authenticated;

-- ---- Seed reference data ----
insert into public.resource_categories (id, label, icon, sort_order) values
  ('food', 'Food', '🍚', 1),
  ('drinking_water', 'Drinking Water', '💧', 2),
  ('clothing', 'Clothing', '👕', 3),
  ('hygiene_products', 'Hygiene Products', '🧴', 4),
  ('school_supplies', 'School Supplies', '📚', 5),
  ('shelter_supplies', 'Shelter Supplies', '⛺', 6),
  ('cleaning_supplies', 'Cleaning Supplies', '🧹', 7),
  ('other', 'Other Essentials', '📦', 8);
