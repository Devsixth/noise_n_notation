-- =====================================================================
-- 0007 — Owner wording: title, privacy notice and consent reflect how
-- feedback is used (analysis, consolidated reporting, discussion,
-- institutional review; anonymised reports may be shared with participants
-- and relevant authorities; data held under the responsibility of Dr Subbiah).
-- Editable later in Admin → Settings.
-- =====================================================================

update public.settings set value = 'Noise & Notation – Feedback Collection', updated_at = now()
 where key = 'app_title';

update public.settings set value =
  'Your name and your mobile number or email are collected only so that this app can recognise you in future sessions, which saves you from registering again. They are not used for any other purpose.',
  updated_at = now()
 where key = 'privacy_why';

update public.settings set value = concat_ws(E'\n',
  'Your name, mobile number and email are kept confidential, are never shared, and never appear in any report or summary.',
  'Your ratings and comments are stored against an internal code, not your name or contact.',
  'Your feedback is kept confidential and anonymised. It may be used for analysis, consolidated reporting, discussion and institutional review, to improve course delivery and learning effectiveness.',
  'Anonymised reports may be shared with participants and relevant authorities.',
  'Data collected is held under the responsibility of Dr Subbiah (Noise & Notation, a free non-commercial initiative).'),
  updated_at = now()
 where key = 'privacy_how';

update public.settings set value = 'I agree to my details and feedback being used as described above.', updated_at = now()
 where key = 'consent_text';

insert into public.schema_migrations (filename) values ('0007_privacy_wording.sql') on conflict do nothing;
