-- Repair the authenticated role check without exposing it to visitors.
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- Admin roles are assigned in the database, never claimed by application code.
REVOKE ALL ON FUNCTION public.claim_admin() FROM PUBLIC, anon, authenticated, service_role;
COMMENT ON FUNCTION public.claim_admin() IS 'DEPRECATED: retained only for migration compatibility; API execution revoked. Assign roles directly in public.user_roles.';

-- Enforce the single owner-admin account at the database boundary.
CREATE OR REPLACE FUNCTION public.enforce_owner_admin()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.role = 'admin'::public.app_role
     AND NEW.user_id <> '956c4d78-955c-49b3-8d37-1d738fab4d6e'::uuid THEN
    RAISE EXCEPTION 'Only the owner account may hold the admin role';
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.enforce_owner_admin() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER enforce_owner_admin_on_roles
BEFORE INSERT OR UPDATE ON public.user_roles
FOR EACH ROW EXECUTE FUNCTION public.enforce_owner_admin();

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::public.app_role
FROM auth.users
WHERE id = '956c4d78-955c-49b3-8d37-1d738fab4d6e'::uuid
  AND lower(email) = 'mebunekestine.ntoko@gmail.com'
  AND email_confirmed_at IS NOT NULL
ON CONFLICT (user_id, role) DO NOTHING;

-- The owner can manage the complete enquiry lifecycle; visitors retain insert-only access.
CREATE POLICY "Admins can delete bookings"
ON public.bookings
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));