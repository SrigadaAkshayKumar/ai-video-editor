# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 03:37.00 · tokens: 721 · lines: 76
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.05–00:03.21] w0–w11 | Interviewer, what is the difference between an array and a linked list?
L002 [00:03.21–00:06.88] w12–w22 | And the fresher says, array is fixed, linked list is dynamic.
L003 [00:07.32–00:11.41] w23–w36 | That answer sounds fine, and it misses the part the interviewer is waiting for.
L004 [00:11.41–00:13.84] w37–w45 | If you have a technical roundcoming, stay with me.
L005 [00:14.23–00:17.95] w46–w61 | By the end, you will have a three-step answer, one real-life example you can say in
L006 [00:17.95–00:21.68] w62–w71 | 10 seconds, and the follow-up question that catches almost everyone.
   … pause 0.72s
L007 [00:22.40–00:23.83] w72–w77 | First, why do they ask this?
L008 [00:23.83–00:28.66] w78–w93 | Because almost every program stores a list of things, and the way you store it decides
L009 [00:28.66–00:30.05] w94–w98 | how fast your code runs.
L010 [00:30.43–00:33.41] w99–w109 | Your interviewer wants to see that you think about the trade-off,
L011 [00:33.92–00:35.06] w110–w113 | not just the definition.
L012 [00:35.46–00:36.77] w114–w118 | Here is the real difference.
L013 [00:36.77–00:40.24] w119–w129 | An array keeps its item side-by-side in one block of memory.
L014 [00:40.74–00:45.05] w130–w145 | A linked list keeps each item in its own small box, and every box holds the
L015 [00:45.05–00:46.71] w146–w150 | address of the next box.
   … pause 0.74s
L016 [00:47.45–00:49.20] w151–w154 | Not fixed against dynamic.
L017 [00:49.20–00:52.81] w155–w170 | The real difference is how you reach an item and what it costs to add or
L018 [00:52.81–00:53.66] w171–w172 | remove one.
L019 [00:53.66–00:55.65] w173–w178 | Step one, give the one-sentence answer.
L020 [00:55.70–00:59.29] w179–w194 | An array stores items next to each other, so you can jump to any item by
L021 [00:59.29–01:00.18] w195–w196 | its position.
L022 [01:00.18–01:04.56] w197–w212 | A linked list stores items as connected nodes, so you must follow the links one by
L023 [01:04.56–01:04.96] w213–w213 | one.
   … pause 1.10s
L024 [01:06.06–01:07.16] w214–w217 | Now, at the cost.
L025 [01:07.16–01:09.38] w218–w223 | Because this is what freshers forget.
L026 [01:09.38–01:13.82] w224–w238 | Reading an item by position in an array takes constant time in a linked list.
L027 [01:13.82–01:17.46] w239–w254 | It takes time that grows with the position because you have to walk through the nodes.
L028 [01:17.46–01:19.52] w255–w262 | Do you remember big⁽?⁾ O from your syllabus?
L029 [01:19.52–01:21.19] w263–w269 | This is exactly where it is used.
   … pause 0.81s
L030 [01:22.00–01:24.53] w270–w275 | Step two, give a real-life example.
L031 [01:24.57–01:28.05] w276–w290 | Think of a row of seats in a cinema and think of a treasure hunt.
L032 [01:28.53–01:30.06] w291–w296 | A cinema row is an array.
L033 [01:30.06–01:31.50] w297–w302 | Every seat has a number, so
L034 [01:31.98–01:33.79] w303–w308 | you walk straight to seat 12.
L035 [01:33.79–01:37.92] w309–w324 | But if one more person must sit in the middle, everyone after that seat has to
L036 [01:37.92–01:38.64] w325–w327 | shift by one.
   … pause 0.97s
L037 [01:39.61–01:41.49] w328–w334 | A treasure hunt is a linked list.
L038 [01:41.49–01:43.69] w335–w343 | Each clue tells you where the next clue is.
L039 [01:43.69–01:46.43] w344–w354 | To find the fifth clue, you must follow the first four.
L040 [01:46.43–01:49.02] w355–w364 | But adding a new clue in the middle is easy.
L041 [01:49.02–01:52.00] w365–w376 | You only change two nodes, the one before and the new one.
   … pause 0.81s
L042 [01:52.81–01:56.56] w377–w390 | So, an array is quick to read and slow to insert in the middle.
L043 [01:56.56–01:59.73] w391–w401 | A linked list is slow to read and quick to insert.
L044 [01:59.73–02:03.49] w402–w417 | Once you are standing at the right place, step three, say when you would use each
L045 [02:03.49–02:03.77] w418–w418 | one.
L046 [02:03.77–02:07.88] w419–w434 | If you read items by position often and the size does not change much, use an
L047 [02:07.88–02:08.37] w435–w435 | array.
L048 [02:08.37–02:12.60] w436–w451 | If you add and remove items often and you really need to jump to a position,
L049 [02:12.60–02:13.76] w452–w456 | a linked list can fit.
   … pause 1.17s
L050 [02:14.93–02:16.28] w457–w461 | Then show one more point.
L051 [02:16.28–02:21.02] w462–w477 | A linked list uses extra memory because every node also stores the address of the next
L052 [02:21.02–02:21.42] w478–w478 | node.
L053 [02:21.47–02:25.83] w479–w494 | An array has no such extra and its items sit together, which is usually friendly to
L054 [02:25.83–02:27.28] w495–w498 | the computer's memory cache.
L055 [02:27.28–02:30.68] w499–w509 | Say these three words in your answer, index node and tradeoff.
L056 [02:30.68–02:34.40] w510–w522 | With these, your answer sounds like someone who has already written the code.
   … pause 0.82s
L057 [02:35.22–02:37.81] w523–w529 | Now the follow-up that catches almost everyone.
L058 [02:37.81–02:43.06] w530–w545 | The interviewer asks, "So is a linked list always better for inserting?" Do not say yes,
L059 [02:43.06–02:43.90] w546–w547 | say this.
L060 [02:44.30–02:46.04] w548–w554 | Only if you already hold the node.
L061 [02:46.04–02:49.84] w555–w570 | To insert in the middle, you first have to find the place and finding it means
L062 [02:49.84–02:50.79] w571–w573 | walking the list.
L063 [02:50.84–02:53.01] w574–w581 | So the total work can still be large.
L064 [02:53.01–02:57.76] w582–w594 | In many real programs, arrays win because of simple access and cache-friendly memory.
   … pause 1.10s
L065 [02:58.86–03:00.27] w595–w598 | And avoid two mistakes.
L066 [03:00.27–03:05.01] w599–w614 | Do not say an array can never grow because languages give you recessed⁽?⁾ lists, which copy
L067 [03:05.01–03:07.08] w615–w621 | items into a bigger block when needed.
L068 [03:07.08–03:10.84] w622–w635 | And do not say a linked list is always faster because⁽?⁾ it is not.
L069 [03:10.84–03:14.13] w636–w647 | So to sum up, one sentence answer with the cost of reading.
L070 [03:14.13–03:17.50] w648–w656 | A real-life example, cinema sits against a treasure hunt.
L071 [03:17.50–03:20.08] w657–w663 | And three words, index node and tradeoff.
L072 [03:20.45–03:23.20] w664–w674 | Then say, it depends on what the program does most often.
   … pause 0.70s
L073 [03:23.90–03:25.40] w675–w681 | Now I want to hear from you.
L074 [03:25.40–03:30.63] w682–w697 | Has an interviewer asked you about arrays, linked lists or any data structure in your interviews?
L075 [03:30.63–03:33.63] w698–w709 | Comment the exact question and I will help you build the answer.
L076 [03:33.63–03:36.80] w710–w720 | If this helped, subscribe so you don't miss the next update.

## Long silences (≥0.8s, -35dB)

- 01:05.25–01:06.06 (0.81s)
- 02:13.86–02:14.93 (1.07s)
- 02:57.89–02:58.86 (0.97s)
