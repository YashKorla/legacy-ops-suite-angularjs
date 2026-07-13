CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TABLE legacy_domain (
  domain_key text PRIMARY KEY,
  name text NOT NULL,
  owner_group text NOT NULL,
  ordinal integer NOT NULL CHECK (ordinal > 0),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE legacy_feature (
  domain_key text NOT NULL REFERENCES legacy_domain(domain_key) ON DELETE CASCADE,
  feature_key text NOT NULL,
  name text NOT NULL,
  description text NOT NULL,
  service_name text NOT NULL,
  controller_name text NOT NULL,
  template_url text NOT NULL,
  legacy_code text NOT NULL UNIQUE,
  route_weight integer NOT NULL CHECK (route_weight > 0),
  ui_variant text NOT NULL,
  service_style text NOT NULL,
  route_depth integer NOT NULL CHECK (route_depth BETWEEN 1 AND 8),
  uses_modal boolean NOT NULL DEFAULT false,
  uses_resource boolean NOT NULL DEFAULT false,
  complexity_score integer NOT NULL CHECK (complexity_score >= 0),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (domain_key, feature_key)
);

CREATE TABLE legacy_record (
  id text PRIMARY KEY,
  domain_key text NOT NULL,
  feature_key text NOT NULL,
  title text NOT NULL,
  owner text NOT NULL,
  status text NOT NULL CHECK (status IN ('open', 'review', 'approved', 'closed', 'draft', 'pending')),
  amount numeric(18, 2) NOT NULL DEFAULT 0 CHECK (amount >= 0),
  currency char(3) NOT NULL CHECK (currency ~ '^[A-Z]{3}$'),
  region text NOT NULL,
  priority text NOT NULL,
  legacy_code text NOT NULL,
  source_system text NOT NULL,
  extra_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT legacy_record_feature_fk
    FOREIGN KEY (domain_key, feature_key)
    REFERENCES legacy_feature(domain_key, feature_key)
    ON DELETE CASCADE
);

CREATE TABLE legacy_record_comment (
  comment_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  record_id text NOT NULL REFERENCES legacy_record(id) ON DELETE CASCADE,
  ordinal integer NOT NULL CHECK (ordinal > 0),
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (record_id, ordinal)
);

CREATE TABLE complexity_model (
  domain_key text NOT NULL,
  feature_key text NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (domain_key, feature_key),
  CONSTRAINT complexity_model_feature_fk
    FOREIGN KEY (domain_key, feature_key)
    REFERENCES legacy_feature(domain_key, feature_key)
    ON DELETE CASCADE
);

CREATE TABLE app_role (
  role_key text PRIMARY KEY,
  display_name text NOT NULL,
  description text NOT NULL
);

CREATE TABLE app_permission (
  permission_key text PRIMARY KEY,
  display_name text NOT NULL,
  description text NOT NULL
);

CREATE TABLE role_permission (
  role_key text NOT NULL REFERENCES app_role(role_key) ON DELETE CASCADE,
  permission_key text NOT NULL REFERENCES app_permission(permission_key) ON DELETE CASCADE,
  PRIMARY KEY (role_key, permission_key)
);

CREATE TABLE app_user (
  user_id text PRIMARY KEY,
  username text NOT NULL,
  password_hash text NOT NULL,
  display_name text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  profile_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX app_user_username_lower_uq ON app_user (lower(username));

CREATE TABLE user_role (
  user_id text NOT NULL REFERENCES app_user(user_id) ON DELETE CASCADE,
  role_key text NOT NULL REFERENCES app_role(role_key) ON DELETE CASCADE,
  assigned_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, role_key)
);

CREATE TABLE audit_event (
  audit_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  record_id text,
  domain_key text,
  feature_key text,
  action text NOT NULL CHECK (action IN ('insert', 'update', 'delete', 'approve')),
  actor text NOT NULL DEFAULT 'system',
  before_data jsonb,
  after_data jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX legacy_feature_variant_idx ON legacy_feature (ui_variant, service_style);
CREATE INDEX legacy_record_feature_status_idx
  ON legacy_record (domain_key, feature_key, status, updated_at DESC);
CREATE INDEX legacy_record_legacy_code_idx ON legacy_record (legacy_code);
CREATE INDEX legacy_record_title_trgm_idx ON legacy_record USING gin (title gin_trgm_ops);
CREATE INDEX legacy_record_owner_trgm_idx ON legacy_record USING gin (owner gin_trgm_ops);
CREATE INDEX complexity_model_payload_gin_idx ON complexity_model USING gin (payload jsonb_path_ops);
CREATE INDEX audit_event_record_time_idx ON audit_event (record_id, created_at DESC);

CREATE OR REPLACE FUNCTION legacy_touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF current_setting('app.disable_touch', true) = 'on' THEN
    RETURN NEW;
  END IF;
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION legacy_audit_record_change()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
  audit_actor text := COALESCE(NULLIF(current_setting('app.actor', true), ''), 'system');
  audit_action text;
BEGIN
  IF current_setting('app.disable_audit', true) = 'on' THEN
    RETURN COALESCE(NEW, OLD);
  END IF;

  audit_action := lower(TG_OP);
  IF TG_OP = 'UPDATE' AND OLD.status IS DISTINCT FROM NEW.status AND NEW.status = 'approved' THEN
    audit_action := 'approve';
  END IF;

  INSERT INTO audit_event (
    record_id,
    domain_key,
    feature_key,
    action,
    actor,
    before_data,
    after_data
  ) VALUES (
    COALESCE(NEW.id, OLD.id),
    COALESCE(NEW.domain_key, OLD.domain_key),
    COALESCE(NEW.feature_key, OLD.feature_key),
    audit_action,
    audit_actor,
    CASE WHEN TG_OP = 'INSERT' THEN NULL ELSE to_jsonb(OLD) END,
    CASE WHEN TG_OP = 'DELETE' THEN NULL ELSE to_jsonb(NEW) END
  );

  RETURN COALESCE(NEW, OLD);
END;
$$;

CREATE TRIGGER legacy_record_touch_updated_at
BEFORE UPDATE ON legacy_record
FOR EACH ROW EXECUTE FUNCTION legacy_touch_updated_at();

CREATE TRIGGER legacy_record_audit
AFTER INSERT OR UPDATE OR DELETE ON legacy_record
FOR EACH ROW EXECUTE FUNCTION legacy_audit_record_change();

CREATE OR REPLACE FUNCTION approve_legacy_record(p_record_id text, p_actor text)
RETURNS SETOF legacy_record
LANGUAGE plpgsql
AS $$
BEGIN
  PERFORM set_config('app.actor', COALESCE(NULLIF(p_actor, ''), 'system'), true);

  RETURN QUERY
  UPDATE legacy_record
  SET status = 'approved'
  WHERE id = p_record_id
  RETURNING *;
END;
$$;

CREATE VIEW v_feature_record_summary AS
SELECT
  f.domain_key,
  f.feature_key,
  f.name AS feature_name,
  f.ui_variant,
  f.service_style,
  count(r.id)::integer AS record_count,
  count(r.id) FILTER (WHERE r.status = 'approved')::integer AS approved_count,
  COALESCE(sum(r.amount), 0)::numeric(18, 2) AS total_amount,
  max(r.updated_at) AS last_updated_at
FROM legacy_feature f
LEFT JOIN legacy_record r
  ON r.domain_key = f.domain_key
 AND r.feature_key = f.feature_key
GROUP BY f.domain_key, f.feature_key, f.name, f.ui_variant, f.service_style;

CREATE VIEW v_effective_user_permission AS
SELECT DISTINCT
  u.user_id,
  u.username,
  ur.role_key,
  rp.permission_key
FROM app_user u
JOIN user_role ur ON ur.user_id = u.user_id
JOIN role_permission rp ON rp.role_key = ur.role_key
WHERE u.active = true;
