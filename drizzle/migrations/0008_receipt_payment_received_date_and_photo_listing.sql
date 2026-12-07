ALTER TABLE public.receipts ADD COLUMN IF NOT EXISTS payment_received_date date;
COMMENT ON COLUMN public.receipts.payment_received_date IS 'Optional actual payment-received date entered by staff; not inferred from receipt creation.';
DROP POLICY IF EXISTS "Vehicle photos public read" ON storage.objects;
CREATE POLICY "Staff and uploaders list vehicle photos" ON storage.objects
FOR SELECT TO authenticated
USING (
  bucket_id = 'vehicle-photos'
  AND (
    owner_id = (select auth.uid()::text)
    OR (select public.has_role((select auth.uid()), 'admin'::public.app_role))
    OR (select public.has_role((select auth.uid()), 'va'::public.app_role))
    OR (select public.has_role((select auth.uid()), 'runner'::public.app_role))
  )
);