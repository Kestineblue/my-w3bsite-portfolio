CREATE TYPE public.booking_status AS ENUM ('new', 'viewed', 'contacted', 'handled');

ALTER TABLE public.bookings
  ADD COLUMN status public.booking_status NOT NULL DEFAULT 'new',
  ADD COLUMN approved boolean NOT NULL DEFAULT false,
  ADD COLUMN viewed_at timestamp with time zone,
  ADD COLUMN contacted_at timestamp with time zone,
  ADD COLUMN handled_at timestamp with time zone;

UPDATE public.bookings SET status = 'handled', handled_at = now() WHERE notified = true;

UPDATE public.bookings SET approved = true WHERE verdict = 'fit';

CREATE INDEX IF NOT EXISTS bookings_status_idx ON public.bookings (status, created_at DESC);