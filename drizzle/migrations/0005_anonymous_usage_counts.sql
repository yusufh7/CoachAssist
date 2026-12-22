CREATE TABLE public.anonymous_usage_counts (
  event_name text PRIMARY KEY CHECK (event_name IN ('session_generated', 'session_saved', 'session_debriefed')),
  event_count bigint NOT NULL DEFAULT 0 CHECK (event_count >= 0)
);
GRANT ALL ON public.anonymous_usage_counts TO service_role;
ALTER TABLE public.anonymous_usage_counts ENABLE ROW LEVEL SECURITY;

INSERT INTO public.anonymous_usage_counts (event_name, event_count) VALUES
  ('session_generated', 0),
  ('session_saved', 0),
  ('session_debriefed', 0);

CREATE OR REPLACE FUNCTION public.increment_anonymous_usage(p_event_name text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF p_event_name NOT IN ('session_generated', 'session_saved', 'session_debriefed') THEN
    RAISE EXCEPTION 'Unsupported anonymous usage event';
  END IF;

  INSERT INTO public.anonymous_usage_counts (event_name, event_count)
  VALUES (p_event_name, 1)
  ON CONFLICT (event_name)
  DO UPDATE SET event_count = public.anonymous_usage_counts.event_count + 1;
END;
$$;
REVOKE ALL ON FUNCTION public.increment_anonymous_usage(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.increment_anonymous_usage(text) TO service_role;

CREATE OR REPLACE FUNCTION public.record_session_generated()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  PERFORM public.increment_anonymous_usage('session_generated');
END;
$$;
REVOKE ALL ON FUNCTION public.record_session_generated() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_session_generated() TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.count_training_session_saved()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  PERFORM public.increment_anonymous_usage('session_saved');
  RETURN NEW;
END;
$$;

CREATE TRIGGER training_sessions_count_saved
AFTER INSERT ON public.training_sessions
FOR EACH ROW EXECUTE FUNCTION public.count_training_session_saved();

CREATE OR REPLACE FUNCTION public.count_session_debriefed()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  PERFORM public.increment_anonymous_usage('session_debriefed');
  RETURN NEW;
END;
$$;

CREATE TRIGGER session_reflections_count_debriefed
AFTER INSERT ON public.session_reflections
FOR EACH ROW EXECUTE FUNCTION public.count_session_debriefed();