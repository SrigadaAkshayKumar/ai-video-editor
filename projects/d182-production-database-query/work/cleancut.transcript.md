# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.05–00:01.26] w0–w4 | It is your third week.
[00:01.26–00:02.95] w5–w9 | Your senior sends one message.
[00:02.95–00:04.54] w10–w14 | Run this update on production.
[00:04.54–00:05.34] w15–w17 | It is urgent.
[00:05.34–00:08.65] w18–w31 | And one missing word in that query can change every row in the customer
[00:08.65–00:09.12] w32–w32 | table.
[00:09.12–00:12.07] w33–w46 | If you are a fresher who may get this message soon, stay for the
[00:12.07–00:12.98] w47–w49 | next five minutes.
[00:12.98–00:15.93] w50–w63 | I will give you three steps to run a query on a live database
[00:15.93–00:16.33] w64–w64 | safely.
[00:16.33–00:19.32] w65–w78 | And the third step is the one that has saved many people from a
[00:19.32–00:20.23] w79–w81 | very bad night.
[00:20.68–00:22.23] w82–w86 | First, what does production mean?
[00:22.23–00:23.78] w87–w91 | Production is the live system.
[00:23.78–00:26.33] w92–w97 | Real customers, real orders, real money.
[00:26.38–00:30.14] w98–w111 | The test copy is called staging, and nothing there matters if you break it.
[00:30.14–00:31.40] w112–w114 | Production is different.
[00:31.40–00:33.88] w115–w123 | A mistake there is seen by users within seconds.
[00:33.88–00:37.65] w124–w137 | Freshers are often asked to run queries there because the task looks small, but
[00:37.65–00:39.53] w138–w143 | small queries can do big damage.
[00:39.53–00:40.96] w144–w148 | So, here are three steps.
[00:41.41–00:42.43] w149–w150 | Step 1.
[00:42.43–00:43.58] w151–w154 | Read before you write.
[00:43.58–00:45.55] w155–w162 | Never start with an update or a delete.
[00:45.55–00:49.19] w163–w176 | Start with a select, take the same condition you plan to use, and run
[00:49.19–00:50.68] w177–w181 | a select with it first.
[00:51.11–00:52.49] w182–w185 | Ask yourself two questions.
[00:52.49–00:54.29] w186–w190 | Which rows does this return?
[00:54.33–00:55.39] w191–w193 | And how many?
[00:55.85–01:00.25] w194–w207 | If your senior said this should change 12 rows, and your select returns 12,000,
[01:00.25–01:01.19] w208–w210 | stop right there.
[01:01.19–01:04.42] w211–w224 | Something is wrong with the condition, and you just found it before it costs
[01:04.42–01:05.08] w225–w225 | anything.
[01:05.08–01:06.52] w226–w230 | Here is a small example.
[01:06.52–01:09.54] w231–w240 | Say your senior wants one customer's wrong phone number fixed.
[01:09.54–01:12.88] w241–w254 | Run a select for that one customer first, look at the row, and only
[01:12.88–01:13.76] w255–w257 | then change it.
[01:14.23–01:16.92] w258–w269 | Also, add a limit when you only want to look at data.
[01:16.92–01:20.11] w270–w283 | Pulling a whole big table on a live system can slow it down for
[01:20.11–01:20.83] w284–w284 | everyone.
[01:21.20–01:21.76] w285–w286 | Step 2.
[01:21.76–01:24.42] w287–w295 | Write the where clause first and use a transaction.
[01:24.42–01:28.20] w296–w309 | The most famous mistake in SQL is an update or delete with no where
[01:28.20–01:28.56] w310–w310 | clause.
[01:28.56–01:31.59] w311–w322 | It changes every row in the table, not one row, every row.
[01:32.02–01:33.07] w323–w327 | So, here is a habit.
[01:33.07–01:36.36] w328–w341 | Type the where condition first, then go back and type the rest of the
[01:36.36–01:37.25] w342–w344 | query around it.
[01:37.25–01:38.92] w345–w351 | That way you can never forget it.
[01:38.92–01:43.20] w352–w365 | Next, if your database supports it, start a transaction before you run the change.
[01:43.20–01:46.05] w366–w374 | After the update, check how many rows were affected.
[01:46.05–01:48.35] w375–w383 | If the number is what you expected, you commit.
[01:48.40–01:51.37] w384–w397 | If it is not, you roll back and it is as if nothing happened.
[01:51.82–01:52.74] w398–w401 | Here is the catch.
[01:52.74–01:55.44] w402–w411 | A transaction can lock the table while it stays open.
[01:55.44–01:58.65] w412–w425 | So, do not leave it hanging while you go for tea, check then commit
[01:58.65–01:59.99] w426–w430 | or roll back straight away.
[02:00.40–02:03.35] w431–w444 | And whenever you can, run the whole thing on staging first with the same
[02:03.35–02:03.72] w445–w445 | steps.
[02:04.17–02:04.21] w446–w447 | Step 3.
[02:04.66–02:07.40] w448–w454 | Get a backup and a written approval.
[02:07.40–02:10.33] w455–w463 | Before any change to leave data, ask one question.
[02:10.33–02:13.87] w464–w475 | If this goes wrong, how do we get the old data back?
[02:13.91–02:18.14] w476–w489 | A good answer is a backup or a copy of the affected rows saved
[02:18.14–02:19.38] w490–w493 | to a separate table.
[02:19.38–02:23.14] w494–w505 | 10 minutes of saving old values can save 10 days of repair.
[02:23.59–02:27.16] w506–w519 | Then ask your senior to confirm the query in writing in the team chat
[02:27.16–02:28.11] w520–w523 | or in the ticket.
[02:28.11–02:30.88] w524–w532 | Something like, "I will run this update on production.
[02:30.88–02:32.31] w533–w537 | It should change 12 rows.
[02:32.31–02:34.60] w538–w544 | Please confirm." This is not about blame.
[02:34.60–02:37.85] w545–w556 | It is a second pair of eyes and good seniors respect it.
[02:38.28–02:39.79] w557–w561 | And one trap to avoid.
[02:39.84–02:43.65] w562–w574 | Never run a query you do not understand just because someone sent it.
[02:44.02–02:46.71] w575–w583 | If a line is unclear, ask what it does.
[02:46.71–02:48.30] w584–w587 | Asking takes one minute.
[02:48.30–02:50.44] w588–w594 | Not asking can take a whole weekend.
[02:50.44–02:54.08] w595–w608 | And if you do make a mistake, tell your senior immediately with the exact
[02:54.08–02:55.73] w609–w615 | query and the time you ran it.
[02:55.73–02:58.37] w616–w624 | A problem reported in 5 minutes can be fixed.
[02:58.37–03:00.98] w625–w633 | A problem hidden for 5 hours becomes a crisis.
[03:01.43–03:04.05] w634–w642 | So, to sum up, read first with a select.
[03:04.05–03:06.75] w643–w651 | Write the where clause first and use a transaction.
[03:06.75–03:09.06] w652–w658 | Take a backup and get written approval.
[03:09.10–03:11.99] w659–w672 | Now tell me in the comments, have you ever run a query on a
[03:11.99–03:14.69] w673–w682 | live system or seen someone make a mistake like this?
[03:14.69–03:16.52] w683–w689 | Share what happened and what you learned.
[03:16.52–03:19.62] w690–w700 | And subscribe so you don't miss the next update for freshers.
