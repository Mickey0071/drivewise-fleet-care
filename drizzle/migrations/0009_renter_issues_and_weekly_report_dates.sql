CREATE TABLE public.renter_issues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  driver_id text REFERENCES public.drivers(id) ON DELETE SET NULL,
  vehicle_id text REFERENCES public.vehicles(id) ON DELETE SET NULL,
  issue_type text NOT NULL CHECK (issue_type IN ('late_payment','breakdown','accident','damage','toll_ticket','complaint')),
  description text NOT NULL,
  priority text NOT NULL DEFAULT 'normal' CHECK (priority IN ('urgent','high','normal','low')),
  owner text,
  needs_owner boolean NOT NULL DEFAULT false,
  date_opened date NOT NULL DEFAULT ((now() AT TIME ZONE 'America/New_York')::date),
  next_step text,
  due_date date,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','in_progress','waiting','closed')),
  notes text,
  closed_at timestamptz,
  created_by uuid DEFAULT auth.uid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE ON public.renter_issues TO authenticated;
GRANT ALL ON public.renter_issues TO service_role;

ALTER TABLE public.renter_issues ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins read renter issues" ON public.renter_issues
  FOR SELECT TO authenticated
  USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));
CREATE POLICY "Admins add renter issues" ON public.renter_issues
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));
CREATE POLICY "Admins update renter issues" ON public.renter_issues
  FOR UPDATE TO authenticated
  USING ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)))
  WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin'::public.app_role)));

CREATE INDEX renter_issues_driver_id_idx ON public.renter_issues (driver_id);
CREATE INDEX renter_issues_vehicle_id_idx ON public.renter_issues (vehicle_id);
CREATE INDEX renter_issues_status_opened_idx ON public.renter_issues (status, date_opened);

CREATE TRIGGER trg_renter_issues_updated
  BEFORE UPDATE ON public.renter_issues
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

ALTER TABLE public.vehicles ADD COLUMN down_since date;
COMMENT ON COLUMN public.vehicles.down_since IS 'Staff-entered date the vehicle went out of service. Cleared when it returns to service.';
ALTER TABLE public.violations ADD COLUMN response_deadline date;
COMMENT ON COLUMN public.violations.response_deadline IS 'Staff-entered date by which the notice must be answered. Never inferred.';

CREATE OR REPLACE FUNCTION public.vehicles_clear_down_dates()
RETURNS trigger
LANGUAGE plpgsql
SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.status IN ('available','rented') AND NOT COALESCE(NEW.has_open_issues, false) THEN
    NEW.down_since := NULL;
    NEW.shop_est_return := NULL;
  END IF;
  RETURN NEW;
END $function$;

CREATE TRIGGER trg_vehicles_clear_down_dates
  BEFORE UPDATE OF status, has_open_issues ON public.vehicles
  FOR EACH ROW EXECUTE FUNCTION public.vehicles_clear_down_dates();