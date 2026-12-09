# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 03:23.56 · tokens: 701 · lines: 82
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.05–00:01.26] w0–w4 | It⁽?⁾ is your third week.
L002 [00:01.26–00:02.95] w5–w9 | Your senior sends one message.
L003 [00:02.95–00:04.54] w10–w14 | Run this update on production.
L004 [00:04.54–00:05.34] w15–w17 | It is urgent.
L005 [00:05.34–00:09.12] w18–w32 | And one missing word in that query can change every row in the customer table.
L006 [00:09.12–00:12.36] w33–w48 | If you are a fresher who may get this message soon, stay for the next five
L007 [00:12.36–00:12.99] w49–w49 | minutes.
L008 [00:12.99–00:16.33] w50–w64 | I will give you three steps to run a query on a live database safely.
L009 [00:16.33–00:19.74] w65–w80 | And the third step is the one that has saved many people from a very bad
L010 [00:19.74–00:20.23] w81–w81 | night.
   … pause 0.65s
L011 [00:20.88–00:22.43] w82–w86 | First, what does production mean?
L012 [00:22.43–00:23.98] w87–w91 | Production⁽?⁾ is the live system.
L013 [00:23.98–00:26.53] w92–w97 | Real customers, real orders, real money.
L014 [00:26.58–00:30.34] w98–w111 | The test copy is called staging, and nothing there matters if you break it.
L015 [00:30.34–00:31.60] w112–w114 | Production is different.
L016 [00:31.60–00:34.08] w115–w123 | A mistake there is seen by users within seconds.
L017 [00:34.08–00:38.61] w124–w139 | Freshers are often asked to run queries there because the task looks small, but small queries
L018 [00:38.61–00:39.73] w140–w143 | can do big damage.
L019 [00:39.73–00:41.16] w144–w148 | So, here are three steps.
   … pause 0.68s
L020 [00:41.84–00:42.86] w149–w150 | Step 1.
L021 [00:42.86–00:44.01] w151–w154 | Read before you write.
L022 [00:44.01–00:45.98] w155–w162 | Never start with an update or a delete.
L023 [00:45.98–00:50.11] w163–w178 | Start with a select, take the same condition you plan to use, and run a select
L024 [00:50.11–00:51.11] w179–w181 | with it first.
L025 [00:51.54–00:52.92] w182–w185 | Ask yourself two questions.
L026 [00:52.92–00:54.72] w186–w190 | Which rows does this return?
L027 [00:54.76–00:55.83] w191–w193 | And how many?
   … pause 0.62s
L028 [00:56.45–01:01.32] w194–w209 | If your senior said this should change 12 rows, and your select returns 12,000, stop right
L029 [01:01.32–01:01.79] w210–w210 | there.
L030 [01:01.79–01:05.68] w211–w225 | Something is wrong with the condition, and you just found it before it costs⁽?⁾ anything.
L031 [01:05.68–01:07.12] w226–w230 | Here is a small example.
L032 [01:07.12–01:10.14] w231–w240 | Say your senior wants one customer's wrong phone number fixed.
L033 [01:10.14–01:14.05] w241–w256 | Run a select for that one customer first, look at the row, and only then change
L034 [01:14.05–01:14.36] w257–w257 | it.
   … pause 0.81s
L035 [01:15.17–01:17.85] w258–w269 | Also, add a limit when you only want to look at data.
L036 [01:17.85–01:21.77] w270–w284 | Pulling a whole big table on a live system can slow it down for everyone.
L037 [01:22.14–01:22.69] w285–w286 | Step 2.
L038 [01:22.69–01:25.35] w287–w295 | Write the where clause first and use a transaction.
L039 [01:25.35–01:29.49] w296–w310 | The most famous mistake in SQL is an update or delete with no where clause.
L040 [01:29.49–01:32.52] w311–w322 | It changes every row in the table, not one row, every row.
   … pause 0.73s
L041 [01:33.25–01:34.30] w323–w327 | So, here is a habit.
L042 [01:34.30–01:38.24] w328–w343 | Type the where condition first, then go back and type the rest of the query around
L043 [01:38.24–01:38.49] w344–w344 | it.
L044 [01:38.49–01:40.15] w345–w351 | That way you can never forget it.
L045 [01:40.15–01:44.43] w352–w365 | Next, if your database supports it, start a transaction before you run the change.
L046 [01:44.43–01:47.29] w366–w374 | After the update, check how many rows were affected.
L047 [01:47.29–01:49.59] w375–w383 | If the number is what you expected, you commit.
L048 [01:49.64–01:52.60] w384–w397 | If it is not, you roll back and it is as if nothing happened.
   … pause 0.98s
L049 [01:53.58–01:54.51] w398–w401 | Here is the catch.
L050 [01:54.51–01:57.21] w402–w411 | A transaction can lock the table while it stays open.
L051 [01:57.21–02:00.67] w412–w427 | So, do not leave it hanging while you go for tea,⁽?⁾ check then commit or roll
L052 [02:00.67–02:01.75] w428–w430 | back straight away.
L053 [02:02.17–02:05.49] w431–w445 | And whenever you can, run the whole thing on staging first with the same steps.
   … pause 0.85s
L054 [02:06.33–02:06.37] w446–w447 | Step 3.
   … pause 0.79s
L055 [02:07.16–02:09.90] w448–w454 | Get a backup and a written approval.
L056 [02:09.90–02:12.83] w455–w463 | Before any change to leave⁽?⁾ data, ask one question.
L057 [02:12.83–02:16.37] w464–w475 | If this goes wrong, how do we get the old data back?
L058 [02:16.41–02:20.83] w476–w491 | A good answer is a backup or a copy of the affected rows saved to a
L059 [02:20.83–02:21.89] w492–w493 | separate table.
L060 [02:21.89–02:25.64] w494–w505 | 10 minutes of saving old values can save 10 days of repair.
   … pause 1.02s
L061 [02:26.66–02:30.44] w506–w521 | Then ask your senior to confirm the query in writing in the team chat or in
L062 [02:30.44–02:31.18] w522–w523 | the ticket.
L063 [02:31.18–02:33.95] w524–w532 | Something like, "I will run this update on production.
L064 [02:33.95–02:35.37] w533–w537 | It should change 12 rows.
L065 [02:35.37–02:37.67] w538–w544 | Please confirm." This is not about blame.
L066 [02:37.67–02:40.92] w545–w556 | It is a second pair of eyes and good seniors respect it.
   … pause 0.66s
L067 [02:41.58–02:43.09] w557–w561 | And one trap to avoid.
L068 [02:43.14–02:46.95] w562–w574 | Never run a query you do not understand just because someone sent it.
L069 [02:47.32–02:50.01] w575–w583 | If a line is unclear, ask what it does.
L070 [02:50.01–02:51.60] w584–w587 | Asking takes one minute.
L071 [02:51.60–02:53.74] w588–w594 | Not asking can take a whole weekend.
L072 [02:53.74–02:57.95] w595–w610 | And if you do make a mistake, tell your senior immediately with the exact query and
L073 [02:57.95–02:59.03] w611–w615 | the time you ran it.
L074 [02:59.03–03:01.66] w616–w624 | A problem reported in 5 minutes can be fixed.
L075 [03:01.66–03:04.28] w625–w633 | A problem hidden for 5 hours becomes a crisis.
   … pause 0.85s
L076 [03:05.13–03:07.75] w634–w642 | So, to sum up, read first with a select.
L077 [03:07.75–03:10.45] w643–w651 | Write the where clause first and use a transaction.
L078 [03:10.45–03:12.75] w652–w658 | Take a backup and get written approval.
L079 [03:12.80–03:16.25] w659–w674 | Now tell me in the comments, have you ever run a query on a live system
L080 [03:16.25–03:18.39] w675–w682 | or seen someone make a mistake like this?
L081 [03:18.39–03:20.22] w683–w689 | Share what happened and what you learned.
L082 [03:20.22–03:23.32] w690–w700 | And subscribe so you don't miss the next update for freshers.

## Long silences (≥0.8s, -35dB)

- 01:52.74–01:53.58 (0.84s)
- 02:25.76–02:26.66 (0.90s)
