# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.05–00:03.21] w0–w11 | Interviewer, what is the difference between an array and a linked list?
[00:03.21–00:06.88] w12–w22 | And the fresher says, array is fixed, linked list is dynamic.
[00:07.32–00:11.41] w23–w36 | That answer sounds fine, and it misses the part the interviewer is waiting for.
[00:11.41–00:13.84] w37–w45 | If you have a technical roundcoming, stay with me.
[00:14.23–00:17.72] w46–w59 | By the end, you will have a three-step answer, one real-life example you can
[00:17.72–00:21.68] w60–w71 | say in ten seconds, and the follow-up question that catches almost everyone.
[00:22.13–00:23.56] w72–w77 | First, why do they ask this?
[00:23.56–00:27.85] w78–w91 | Because almost every program stores a list of things, and the way you store
[00:27.85–00:29.79] w92–w98 | it decides how fast your code runs.
[00:30.16–00:34.12] w99–w112 | Your interviewer wants to see that you think about the trade-off, not just the
[00:34.12–00:34.73] w113–w113 | definition.
[00:35.13–00:36.43] w114–w118 | Here is the real difference.
[00:36.43–00:39.91] w119–w129 | An array keeps its item side-by-side in one block of memory.
[00:40.40–00:44.13] w130–w143 | A linked list keeps each item in its own small box, and every box
[00:44.13–00:46.37] w144–w150 | holds the address of the next box.
[00:46.81–00:48.56] w151–w154 | Not fixed against dynamic.
[00:48.56–00:52.03] w155–w168 | The real difference is how you reach an item and what it costs to
[00:52.03–00:53.02] w169–w172 | add or remove one.
[00:53.02–00:55.01] w173–w178 | Step one, give the one-sentence answer.
[00:55.06–00:58.48] w179–w192 | An array stores items next to each other, so you can jump to any
[00:58.48–00:59.55] w193–w196 | item by its position.
[00:59.55–01:03.63] w197–w210 | A linked list stores items as connected nodes, so you must follow the links
[01:03.63–01:04.33] w211–w213 | one by one.
[01:04.79–01:05.90] w214–w217 | Now, add the cost.
[01:05.90–01:08.12] w218–w223 | Because this is what freshers forget.
[01:08.12–01:12.16] w224–w237 | Reading an item by position in an array takes constant time in a linked
[01:12.16–01:12.55] w238–w238 | list.
[01:12.55–01:15.65] w239–w252 | It takes time that grows with the position because you have to walk through
[01:15.65–01:16.20] w253–w254 | the nodes.
[01:16.20–01:18.26] w255–w262 | Do you remember big O from your syllabus?
[01:18.26–01:19.92] w263–w269 | This is exactly where it is used.
[01:20.37–01:22.89] w270–w275 | Step two, give a real-life example.
[01:22.94–01:26.21] w276–w289 | Think of a row of seats in a cinema and think of a treasure
[01:26.21–01:26.41] w290–w290 | hunt.
[01:26.89–01:28.42] w291–w296 | A cinema row is an array.
[01:28.42–01:32.16] w297–w308 | Every seat has a number, so you walk straight to seat twelve.
[01:32.16–01:36.06] w309–w322 | But if one more person must sit in the middle, everyone after that seat
[01:36.06–01:37.01] w323–w327 | has to shift by one.
[01:37.44–01:39.33] w328–w334 | A treasure hunt is a linked list.
[01:39.33–01:41.52] w335–w343 | Each clue tells you where the next clue is.
[01:41.52–01:44.27] w344–w354 | To find the fifth clue, you must follow the first four.
[01:44.27–01:46.85] w355–w364 | But adding a new clue in the middle is easy.
[01:46.85–01:49.83] w365–w376 | You only change two notes, the one before and the new one.
[01:50.31–01:54.06] w377–w390 | So, an array is quick to read and slow to insert in the middle.
[01:54.06–01:57.23] w391–w401 | A linked list is slow to read and quick to insert.
[01:57.23–02:00.68] w402–w415 | Once you are standing at the right place, step three, say when you would
[02:00.68–02:01.27] w416–w418 | use each one.
[02:01.27–02:05.08] w419–w432 | If you read items by position often and the size does not change much,
[02:05.08–02:05.87] w433–w435 | use an array.
[02:05.87–02:09.29] w436–w449 | If you add and remove items often and you rarely need to jump to
[02:09.29–02:11.26] w450–w456 | a position, a linked list can fit.
[02:11.73–02:13.08] w457–w461 | Then show one more point.
[02:13.08–02:17.51] w462–w475 | A linked list uses extra memory because every node also stores the address of
[02:17.51–02:18.22] w476–w478 | the next node.
[02:18.27–02:22.06] w479–w492 | An array has no such extra and its items sit together, which is usually
[02:22.06–02:24.08] w493–w498 | friendly to the computer's memory cache.
[02:24.08–02:27.48] w499–w509 | Say these three words in your answer, index node and tradeoff.
[02:27.48–02:31.20] w510–w522 | With these, your answer sounds like someone who has already written the code.
[02:31.65–02:34.24] w523–w529 | Now the follow-up that catches almost everyone.
[02:34.24–02:38.84] w530–w543 | The interviewer asks, "So is a linked list always better for inserting?" Do not
[02:38.84–02:40.33] w544–w547 | say yes, say this.
[02:40.74–02:42.48] w548–w554 | Only if you already hold the node.
[02:42.48–02:45.92] w555–w568 | To insert in the middle, you first have to find the place and finding
[02:45.92–02:47.23] w569–w573 | it means walking the list.
[02:47.28–02:49.44] w574–w581 | So the total work can still be large.
[02:49.44–02:54.19] w582–w594 | In many real programs, arrays win because of simple access and cache-friendly memory.
[02:54.66–02:56.07] w595–w598 | And avoid two mistakes.
[02:56.07–03:00.22] w599–w612 | Do not say an array can never grow because languages give you resizable lists,
[03:00.22–03:02.88] w613–w621 | which copy items into a bigger block when needed.
[03:02.88–03:06.64] w622–w635 | And do not say a linked list is always faster because it is not.
[03:06.64–03:09.93] w636–w647 | So to sum up, one sentence answer with the cost of reading.
[03:09.93–03:13.30] w648–w656 | A real-life example, cinema seats against a treasure hunt.
[03:13.30–03:15.88] w657–w663 | And three words, index node and tradeoff.
[03:16.25–03:19.00] w664–w674 | Then say, it depends on what the program does most often.
[03:19.46–03:20.97] w675–w681 | Now I want to hear from you.
[03:20.97–03:25.34] w682–w695 | Has an interviewer asked you about arrays, linked lists or any data structure in
[03:25.34–03:26.19] w696–w697 | your interviews?
[03:26.19–03:29.20] w698–w709 | Comment the exact question and I will help you build the answer.
[03:29.20–03:32.37] w710–w720 | If this helped, subscribe so you don't miss the next update.
