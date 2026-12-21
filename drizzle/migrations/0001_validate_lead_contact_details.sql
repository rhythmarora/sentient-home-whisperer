CREATE OR REPLACE FUNCTION public.validate_lead_contact()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  digits text;
  national text;
BEGIN
  IF NEW.phone IS NOT NULL AND btrim(NEW.phone) <> '' THEN
    IF NEW.phone !~ '^[+0-9[:space:]().-]+$' THEN
      RAISE EXCEPTION 'Invalid phone number' USING ERRCODE = '23514';
    END IF;
    digits := regexp_replace(NEW.phone, '[^0-9]', '', 'g');
    IF length(digits) < 10 OR length(digits) > 15 THEN
      RAISE EXCEPTION 'Invalid phone number' USING ERRCODE = '23514';
    END IF;
    national := regexp_replace(digits, '^0+', '');
    IF length(national) = 12 AND left(national, 2) = '91' THEN
      national := substr(national, 3);
    END IF;
    IF (SELECT count(DISTINCT c) FROM regexp_split_to_table(national, '') AS c WHERE c <> '') < 3
       OR position(national IN '01234567890123456789') > 0
       OR position(national IN '98765432109876543210') > 0 THEN
      RAISE EXCEPTION 'Invalid phone number' USING ERRCODE = '23514';
    END IF;
  END IF;

  IF NEW.email IS NOT NULL AND btrim(NEW.email) <> ''
     AND btrim(NEW.email) !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' THEN
    RAISE EXCEPTION 'Invalid email address' USING ERRCODE = '23514';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS validate_lead_contact ON public.leads;
CREATE TRIGGER validate_lead_contact
BEFORE INSERT ON public.leads
FOR EACH ROW EXECUTE FUNCTION public.validate_lead_contact();