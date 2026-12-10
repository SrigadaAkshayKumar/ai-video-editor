# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.05–00:00.73] w0–w0 | Interviewer.
[00:00.73–00:03.49] w1–w12 | What is the difference between an inner join and a left join?
[00:03.93–00:07.68] w13–w26 | And the fresher says, "Left join gives all the rows from the left table."
[00:08.04–00:09.11] w27–w28 | Then silence.
[00:09.11–00:12.08] w29–w39 | That half answer loses more SQL questions than any hard topic.
[00:12.08–00:14.71] w40–w48 | If you have an interview coming, stay with me.
[00:15.11–00:18.24] w49–w62 | By the end, you will have a three-step answer that works for every join
[00:18.24–00:18.95] w63–w63 | question.
[00:18.95–00:22.34] w64–w77 | One tiny example you can draw on paper in 10 seconds, and the trap
[00:22.34–00:25.22] w78–w88 | that makes a left join quietly act like an inner join.
[00:25.67–00:27.17] w89–w92 | First, why joins exist?
[00:27.17–00:30.02] w93–w101 | In a real project, data is split across tables.
[00:30.02–00:31.25] w102–w105 | One table has students.
[00:31.25–00:32.85] w106–w110 | Another table has their marks.
[00:32.85–00:34.33] w111–w115 | They share one common column.
[00:34.33–00:38.14] w116–w129 | The student ID, a join, puts a student and their marks on the same
[00:38.14–00:39.73] w130–w133 | row using that column.
[00:40.18–00:41.53] w134–w137 | Now, imagine two tables.
[00:41.53–00:43.25] w138–w141 | Students has four students.
[00:43.25–00:45.39] w142–w146 | Asha, Ravi, Meena, and Kiran.
[00:45.39–00:47.19] w147–w154 | Marks has rows for only three of them.
[00:47.19–00:48.44] w155–w158 | Asha, Ravi, and Meena.
[00:48.44–00:49.55] w159–w162 | Kiran missed the exam.
[00:49.55–00:53.38] w163–w175 | Keep this picture in your head because every join answer comes from it.
[00:53.38–00:54.66] w176–w179 | Step one, inner join.
[00:54.66–00:58.12] w180–w191 | An inner join keeps only the rows that match on both sides.
[00:58.57–01:01.19] w192–w199 | In our example, the result has three rows.
[01:01.19–01:02.86] w200–w203 | Asha, Ravi, and Meena.
[01:03.27–01:06.19] w204–w215 | Kiran is gone because he has no row in the marks table.
[01:06.19–01:10.14] w216–w228 | So, your one-line answer is, an inner join returns only the matching rows.
[01:10.14–01:11.11] w229–w233 | When do you use it?
[01:11.11–01:14.71] w234–w247 | When you only care about records that exist in both places like orders that
[01:14.76–01:15.94] w248–w250 | have a payment.
[01:16.40–01:17.95] w251–w254 | Step two, left join.
[01:18.40–01:22.48] w255–w268 | A left join keeps every row from the left table and adds the matching
[01:22.48–01:23.44] w269–w272 | data from the right.
[01:23.44–01:26.43] w273–w286 | If there is no match, the right side is filled with null, which means
[01:26.43–01:27.13] w287–w287 | empty.
[01:27.59–01:29.78] w288–w295 | In our example, the result has four rows.
[01:30.23–01:33.14] w296–w305 | Kiran is now there, but his marks column shows null.
[01:33.61–01:37.64] w306–w319 | So, your one-line answer is, a left join returns all rows from the left
[01:37.64–01:40.29] w320–w329 | table and null where the right table has no match.
[01:40.73–01:44.56] w330–w341 | Use it when you need everyone, even the ones with missing data.
[01:44.56–01:48.21] w342–w355 | For example, which students did not write the exam, Kiran is exactly the row
[01:48.21–01:49.32] w356–w359 | you were looking for.
[01:49.32–01:51.67] w360–w367 | Step three is what makes the interviewer smile.
[01:51.67–01:53.19] w368–w371 | Do not recite definitions.
[01:53.19–01:56.93] w372–w385 | Say it with the example in this order, the one-line difference, then the table,
[01:56.93–01:58.14] w386–w388 | then the result.
[01:58.59–02:01.67] w389–w397 | You can say with an inner join, Kiran disappears.
[02:01.67–02:04.15] w398–w406 | With a left join, Kiran stays with null marks.
[02:04.15–02:07.14] w407–w416 | That is the whole difference and it takes 10 seconds.
[02:07.14–02:09.95] w417–w430 | And if they ask about a right join, say it is the same as
[02:09.95–02:11.98] w431–w437 | a left join with the table swapped.
[02:11.98–02:14.57] w438–w446 | A full join keeps unmatched rows from both sides.
[02:14.57–02:16.74] w447–w452 | Most freshers never get beyond this.
[02:16.74–02:18.55] w453–w460 | So, stay calm and go step by step.
[02:19.00–02:22.48] w461–w474 | Now, the trap I promised, it is the mistake that makes a left join
[02:22.48–02:24.49] w475–w480 | quietly behave like an inner join.
[02:24.49–02:27.57] w481–w494 | You write a left join and then in the where part, you add a
[02:27.57–02:30.75] w495–w504 | condition on the marks table like marks greater than 40.
[02:30.75–02:33.85] w505–w515 | Kiran has null marks and null is never greater than 40.
[02:33.85–02:35.11] w516–w520 | So, his row is removed.
[02:35.11–02:38.95] w521–w534 | Your left join just turned into an inner join and nobody gets an error.
[02:39.39–02:40.52] w535–w538 | The fix is simple.
[02:40.52–02:44.02] w539–w552 | Put the condition on the right table in the on part of the join,
[02:44.02–02:47.52] w553–w566 | not in the where part or say clearly that you want the null rows
[02:47.52–02:48.02] w567–w567 | too.
[02:48.02–02:51.74] w568–w581 | In an interview, if you mention this trap by yourself, you will stand out
[02:51.74–02:54.00] w582–w588 | from almost every fresher in the room.
[02:54.46–02:57.24] w589–w597 | So, to sum up, inner join keeps only matches.
[02:57.24–03:01.33] w598–w611 | Left join keeps every left row and feels null and always answer with a
[03:01.33–03:02.41] w612–w613 | small example.
[03:02.41–03:03.98] w614–w618 | This week, do one thing.
[03:03.98–03:07.54] w619–w632 | Make two tiny tables on a free SQL practice site and run an inner
[03:07.54–03:09.52] w633–w638 | join and a left join yourself.
[03:09.52–03:13.04] w639–w649 | It takes 15 minutes and you will never forget the difference.
[03:13.50–03:17.71] w650–w663 | Now, tell me in the comments which SQL question scared you most in your
[03:17.71–03:20.99] w664–w670 | interview, joins, group by or something else.
[03:20.99–03:25.01] w671–w684 | Write it below and I will read your answers and subscribe so you don't
[03:25.01–03:26.16] w685–w688 | miss the next update.
