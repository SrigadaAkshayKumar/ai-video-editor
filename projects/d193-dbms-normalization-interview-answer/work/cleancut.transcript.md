# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.05–00:02.66] w0–w6 | Interviewer, what is normalization in a database?
[00:02.66–00:05.64] w7–w15 | And the fresher says, it is removing duplicate data.
[00:05.64–00:09.08] w16–w29 | Then silence, that is half an answer, and the interviewer is waiting for the
[00:09.08–00:09.81] w30–w31 | other half.
[00:09.81–00:12.34] w32–w41 | If you have a technical interview coming, stay with me.
[00:12.34–00:15.98] w42–w55 | By the end, you will have a three-step answer for normalization, one small table
[00:15.98–00:20.40] w56–w69 | you can draw in 10 seconds, and the follow-up question that catches almost everyone.
[00:20.85–00:22.84] w70–w75 | First, why do interviewers ask this?
[00:22.84–00:27.44] w76–w89 | Because almost every project you join stores, data and tables, and badly designed tables
[00:27.44–00:29.69] w90–w97 | cause bugs that are painful to fix later.
[00:29.74–00:31.04] w98–w102 | Here is a small example.
[00:31.04–00:34.80] w103–w116 | A student table where every row also repeats the college name, the college city,
[00:34.80–00:36.38] w117–w121 | and the college phone number.
[00:36.38–00:38.30] w122–w128 | Now the college changes its phone number.
[00:38.30–00:42.03] w129–w142 | You must update it in a thousand rows, miss one row, and your database
[00:42.03–00:44.61] w143–w151 | now tells two different stories about the same college.
[00:45.06–00:47.55] w152–w157 | That is the problem normalization solves.
[00:47.55–00:49.51] w158–w164 | Keep this one table in your head.
[00:49.51–00:51.15] w165–w171 | We will fix it step by step.
[00:51.15–00:53.40] w172–w180 | Step one, say what it is in one sentence.
[00:53.40–00:58.58] w181–w194 | Normalization is organizing data into separate related tables, so that each fact is stored
[00:58.58–01:00.00] w195–w198 | in only one place.
[01:00.05–01:00.78] w199–w201 | Then say why?
[01:01.23–01:05.60] w202–w215 | It reduces repeated data and it prevents update problems, where you change a value
[01:05.60–01:07.37] w216–w222 | in one row and forget the others.
[01:07.37–01:08.53] w223–w226 | Notice what you did.
[01:08.53–01:10.99] w227–w234 | You did not say removing duplicates and stop.
[01:10.99–01:15.02] w235–w248 | You said one fact, one place, that small change makes your answer sound like
[01:15.02–01:17.59] w249–w255 | someone who has actually designed a table.
[01:17.64–01:20.53] w256–w263 | Step two, name the forms in simple words.
[01:20.53–01:22.45] w264–w268 | Interviewers usually stop at three.
[01:22.45–01:23.52] w269–w271 | First normal form.
[01:23.98–01:27.48] w272–w282 | Every cell holds one value and there are no repeating groups.
[01:27.48–01:30.98] w283–w296 | If a student has three phone numbers, do not put all three in one
[01:30.98–01:31.86] w297–w297 | cell.
[01:31.86–01:34.80] w298–w306 | Also, each row is identified by a primary key.
[01:35.25–01:36.28] w307–w309 | Second normal form.
[01:36.28–01:39.21] w310–w323 | Everything in the row must depend on the whole key, not just a part
[01:39.21–01:39.67] w324–w325 | of it.
[01:39.67–01:43.22] w326–w339 | This matters when the key is made of two columns, like student and subject.
[01:43.22–01:45.85] w340–w352 | The student's name belongs in the student table, not in the marks table.
[01:45.89–01:46.99] w353–w355 | Third normal form.
[01:47.42–01:50.15] w356–w364 | Columns must depend on the key and nothing else.
[01:50.15–01:53.06] w365–w378 | If you store both a pin code and the city and the pin code
[01:53.06–01:57.75] w379–w392 | decides the city, then the city is an extra dependency that belongs in its
[01:57.75–01:58.76] w393–w394 | own table.
[01:58.76–02:01.01] w395–w399 | Here is a memory line.
[02:01.01–02:03.76] w400–w409 | The key, the whole key and nothing but the key.
[02:04.19–02:06.18] w410–w416 | Step three, and this is the trap.
[02:06.18–02:11.39] w417–w430 | After your answer, the interviewer asks, should we always normalize everything as far as
[02:11.39–02:12.14] w431–w431 | possible?
[02:12.14–02:13.71] w432–w436 | The honest answer is no.
[02:13.71–02:17.69] w437–w449 | More tables means more joins when you read data and joins cause time.
[02:17.69–02:23.27] w450–w463 | Microsoft's own database guidance says that third normal form is considered the highest level
[02:23.27–02:28.35] w464–w477 | necessary for most applications and also says that real world situations do not always
[02:28.35–02:30.28] w478–w480 | allow perfect compliance.
[02:30.28–02:32.25] w481–w487 | Many small tables can even slow performance.
[02:32.26–02:36.63] w488–w501 | So say this, I would normalize to third normal form by default and break
[02:36.63–02:40.08] w502–w515 | the rule on purpose only when reads must be very fast and I would
[02:40.08–02:43.09] w516–w523 | accept the duplicate data and handle it carefully.
[02:43.09–02:47.86] w524–w537 | That one answer shows judgment and judgment is what the interviewer is really testing.
[02:47.87–02:50.04] w538–w545 | Now what do we do this week today?
[02:50.04–02:53.82] w546–w559 | Draw the student and college example on paper and split it into two tables
[02:53.82–02:55.58] w560–w564 | without looking at this video.
[02:55.58–02:59.16] w565–w578 | Tomorrow take any small project you have made, a library app or a shop
[02:59.16–03:03.10] w579–w592 | app and check each table against the key, the whole key and nothing but
[03:03.10–03:03.49] w593–w594 | the key.
[03:03.54–03:07.22] w595–w604 | And practice saying the answer out loud in 30 seconds.
[03:07.22–03:10.06] w605–w613 | One fact, one place, three forms and the tradeoff.
[03:10.06–03:13.18] w614–w623 | If you can say it without stopping, you are ready.
[03:13.18–03:17.40] w624–w637 | So to sum up, normalization means one fact, one place, know the three forms,
[03:17.40–03:19.74] w638–w647 | the key, the whole key and nothing but the key.
[03:19.74–03:23.55] w648–w660 | And when they ask if you should always normalize, talk about the tradeoff.
[03:23.55–03:25.93] w661–w665 | Now I want your answer.
[03:25.93–03:29.26] w666–w679 | Comment the one database question that confused you most in an interview and I
[03:29.26–03:30.80] w680–w686 | will cover it in a future video.
[03:30.85–03:35.17] w687–w700 | If this helped, like the video and subscribe so you don't miss the next
[03:35.17–03:35.68] w701–w701 | update.
