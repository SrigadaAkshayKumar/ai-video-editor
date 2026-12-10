# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 03:29.08 · tokens: 689 · lines: 76
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.05–00:00.73] w0–w0 | Interviewer.
L002 [00:00.73–00:03.49] w1–w12 | What is the difference between an inner join and a left join?
L003 [00:03.93–00:09.11] w13–w28 | And the fresher says, "Left join gives all the rows from the left table." Then silence.
L004 [00:09.11–00:12.08] w29–w39 | That half answer loses more SQL questions than any hard topic.
L005 [00:12.08–00:14.71] w40–w48 | If you have an interview coming, stay with me.
L006 [00:15.11–00:18.95] w49–w63 | By the end, you will have a three-step answer that works for every join question.
L007 [00:18.95–00:22.85] w64–w79 | One tiny example you can draw on paper in 10 seconds, and the trap that makes
L008 [00:22.85–00:25.22] w80–w88 | a left join quietly act like an inner join.
   … pause 0.62s
L009 [00:25.84–00:27.34] w89–w92 | First, why joins exist?
L010 [00:27.34–00:30.18] w93–w101 | In a real project, data is split across tables.
L011 [00:30.18–00:31.42] w102–w105 | One table has students.
L012 [00:31.42–00:33.02] w106–w110 | Another table has their marks.
L013 [00:33.02–00:34.49] w111–w115 | They share one common column.
L014 [00:34.49–00:38.96] w116–w131 | The student ID,⁽?⁾ a join, puts a student and their marks on the same row using
L015 [00:38.96–00:39.90] w132–w133 | that column.
L016 [00:40.48–00:41.83] w134–w137 | Now, imagine two tables.
L017 [00:41.83–00:43.55] w138–w141 | Students has four students.
L018 [00:43.55–00:45.69] w142–w146 | Asha, Ravi, Meena, and Kiran.
L019 [00:45.69–00:47.48] w147–w154 | Marks has rows for only three of them.
L020 [00:47.48–00:48.74] w155–w158 | Asha, Ravi, and Meena.
L021 [00:48.74–00:49.85] w159–w162 | Kiran meets the exam.
L022 [00:49.85–00:53.68] w163–w175 | Keep this picture in your head because every join answer comes from it.
L023 [00:53.68–00:54.96] w176–w179 | Step one, inner join.
L024 [00:54.96–00:58.41] w180–w191 | An inner join keeps only the rows that match on both sides.
   … pause 0.75s
L025 [00:59.17–01:01.79] w192–w199 | In our example, the result has three rows.
L026 [01:01.79–01:03.46] w200–w203 | Asha, Ravi, and Meena.
L027 [01:03.87–01:06.79] w204–w215 | Kiran is gone because he has no row in the marks table.
L028 [01:06.79–01:10.74] w216–w228 | So, your one-line answer is, an⁽?⁾ inner join returns only the matching rows.
L029 [01:10.74–01:11.71] w229–w233 | When do you use it?
L030 [01:11.71–01:15.71] w234–w249 | When you only care about records that exist in both places like orders that have a
L031 [01:15.71–01:16.54] w250–w250 | payment.
L032 [01:17.13–01:18.68] w251–w254 | Step two, left join.
L033 [01:19.26–01:23.74] w255–w270 | A left join keeps every row from the left table and adds the matching data from
L034 [01:23.74–01:24.31] w271–w272 | the right.
L035 [01:24.31–01:28.00] w273–w287 | If there is no match, the right side is filled with null, which means empty.
   … pause 0.62s
L036 [01:28.62–01:30.82] w288–w295 | In our example, the result has four rows.
L037 [01:31.34–01:34.24] w296–w305 | Kiran is now there, but his marks column shows null.
   … pause 0.70s
L038 [01:34.94–01:39.67] w306–w321 | So, your one-line answer is, a left join returns all rows from the left table and
L039 [01:39.67–01:41.62] w322–w329 | null where the right table has no match.
   … pause 0.78s
L040 [01:42.40–01:46.22] w330–w341 | Use it when you need everyone, even the ones with missing data.
L041 [01:46.22–01:50.11] w342–w357 | For example, which students did not write the exam, Kiran is exactly the row you were
L042 [01:50.10–01:50.99] w358–w359 | looking for.
L043 [01:50.99–01:53.33] w360–w367 | Step three is what makes the interviewer smile.
L044 [01:53.33–01:54.85] w368–w371 | Do not recite definitions.
L045 [01:54.85–01:58.89] w372–w387 | Say it with the example in this order, the one-line difference, then the table, then the
L046 [01:58.89–01:59.81] w388–w388 | result.
   … pause 0.75s
L047 [02:00.55–02:03.63] w389–w397 | You can say with⁽?⁾ an inner join, Kiran disappears.
L048 [02:03.63–02:06.11] w398–w406 | With a left join, Kiran stays with null marks.
L049 [02:06.11–02:09.11] w407–w416 | That is the whole difference and it takes 10 seconds.
L050 [02:09.11–02:12.46] w417–w432 | And if they ask about a right join, say it is the same as a left
L051 [02:12.46–02:13.94] w433–w437 | join with the table swapped.
L052 [02:13.94–02:16.53] w438–w446 | A full join keeps unmatched rows from both sides.
L053 [02:16.53–02:18.70] w447–w452 | Most freshers never get beyond this.
L054 [02:18.70–02:20.52] w453–w460 | So, stay calm and go step by step.
   … pause 0.62s
L055 [02:21.14–02:25.46] w461–w476 | Now, the trap I promised, it is the mistake that makes a left join quietly behave
L056 [02:25.46–02:26.62] w477–w480 | like an inner join.
L057 [02:26.62–02:30.35] w481–w496 | You write a left join and then in the where part, you add a condition on
L058 [02:30.35–02:32.88] w497–w504 | the marks table like⁽?⁾ marks greater than 40.
L059 [02:32.88–02:35.98] w505–w515 | Kiran has null marks and null is never greater than 40.
L060 [02:35.98–02:37.24] w516–w520 | So, his row is removed.
L061 [02:37.24–02:41.09] w521–w534 | Your left join just turned into an inner join and nobody gets an error.
   … pause 0.64s
L062 [02:41.73–02:42.85] w535–w538 | The fix is simple.
L063 [02:42.85–02:46.66] w539–w554 | Put the condition on the right table in the on part of the join, not in
L064 [02:46.66–02:50.35] w555–w567 | the where part or say clearly that you want the null rows too.
L065 [02:50.35–02:54.67] w568–w583 | In an interview, if you mention this trap by yourself, you will stand out from almost
L066 [02:54.67–02:56.33] w584–w588 | every fresher in the room.
   … pause 0.63s
L067 [02:56.96–02:59.74] w589–w597 | So, to sum up, inner join keeps only matches.
L068 [02:59.74–03:04.91] w598–w613 | Left join keeps every left row and feels null and always answer with a small example.
L069 [03:04.91–03:06.48] w614–w618 | This week, do one thing.
L070 [03:06.48–03:10.54] w619–w634 | Make two tiny tables on a free SQL practice site and run an inner join and
L071 [03:10.54–03:12.02] w635–w638 | a left join yourself.
L072 [03:12.02–03:15.54] w639–w649 | It takes 15 minutes and you will never forget the difference.
   … pause 0.76s
L073 [03:16.30–03:21.72] w650–w665 | Now, tell me in the comments which SQL question scared you most in your interview, joins,
L074 [03:21.72–03:23.79] w666–w670 | group by or something else.
L075 [03:23.79–03:28.28] w671–w686 | Write it below and I will read your answers and subscribe so you don't miss the
L076 [03:28.28–03:28.96] w687–w688 | next update.

## Long silences (≥0.8s, -35dB)

- none
