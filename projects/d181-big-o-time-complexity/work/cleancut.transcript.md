# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.03–00:00.98] w0–w2 | Your code works.
[00:00.98–00:02.22] w3–w5 | The interviewer smiles.
[00:02.22–00:06.50] w6–w19 | And then, they ask one question that makes half of all freshers go silent.
[00:06.50–00:08.36] w20–w26 | What is the time complexity of this?
[00:08.36–00:11.67] w27–w40 | If you are a fresher preparing for coding rounds, stay for the next five
[00:11.67–00:12.14] w41–w41 | minutes.
[00:12.14–00:15.48] w42–w55 | I will give you three steps to answer this question in plain words, even
[00:15.48–00:17.14] w56–w62 | if Big O has always confused you.
[00:17.14–00:19.97] w63–w76 | And the third step is the one that separates a good answer from a
[00:19.97–00:20.64] w77–w78 | great one.
[00:21.09–00:23.53] w79–w85 | First, what does time complexity actually mean?
[00:23.53–00:24.82] w86–w90 | It does not mean seconds.
[00:24.82–00:28.03] w91–w100 | Your laptop and the interviewer's laptop run at different speeds.
[00:28.06–00:29.57] w101–w104 | Time complexity means this.
[00:29.57–00:33.18] w105–w117 | When the input gets bigger, how much more work does your code do?
[00:33.18–00:33.96] w118–w120 | That is all.
[00:33.96–00:37.70] w121–w134 | If you have 10 items or 10 lakh items, does the work grow slowly
[00:37.70–00:38.92] w135–w138 | or does it explode?
[00:39.36–00:42.56] w139–w149 | Big O is just the short way of writing that growth.
[00:42.56–00:45.78] w150–w160 | So, when someone asks the time complexity, they are really asking.
[00:45.78–00:47.80] w161–w167 | What happens when the input becomes huge?
[00:47.80–00:49.52] w168–w172 | Step one, count the loops.
[00:49.52–00:53.02] w173–w186 | If your code has no loop and does one thing, like reading the first
[00:53.02–00:56.97] w187–w200 | item of a list, the work stays the same, however big the input is.
[00:56.97–00:59.49] w201–w207 | We call that O(1) or constant time.
[00:59.91–01:03.61] w208–w221 | If your code has one loop that goes through every item once, the work
[01:03.61–01:05.10] w222–w227 | grows in step with the input.
[01:05.56–01:07.80] w228–w233 | Double the items, double the work.
[01:07.80–01:09.60] w234–w239 | That is O(n) or linear time.
[01:09.60–01:12.95] w240–w253 | If you have a loop inside a loop, both going through the items, the
[01:12.95–01:15.10] w254–w257 | work grows much faster.
[01:15.10–01:17.10] w258–w263 | 10 items means a hundred steps.
[01:17.48–01:19.55] w264–w270 | A thousand items means a million steps.
[01:19.94–01:24.16] w271–w283 | That is O(n)^2 and it is the one interviewers want you to notice.
[01:24.64–01:27.53] w284–w295 | Say it out loud while you point at the code one loop.
[01:27.53–01:29.46] w296–w300 | So, O(n) to nested loops.
[01:29.46–01:31.64] w301–w302 | So, O(n)^2.
[01:31.64–01:33.32] w303–w311 | Step two, spot the smarter way and say it.
[01:33.32–01:36.55] w312–w325 | Suppose the question is, find two numbers in a list that add up to
[01:36.55–01:37.19] w326–w327 | a target.
[01:37.19–01:40.08] w328–w336 | Your first idea is two loops checking every pair.
[01:40.08–01:42.01] w337–w342 | That works and it is O(n)^2.
[01:42.01–01:43.00] w343–w346 | Do not hide it.
[01:43.00–01:43.94] w347–w348 | Say it.
[01:44.40–01:46.09] w349–w354 | Then say, I can do better.
[01:46.09–01:49.60] w355–w368 | If I store the numbers I have seen in a hashmap, I only need
[01:49.60–01:49.98] w369–w370 | one loop.
[01:49.98–01:52.37] w371–w384 | Because I can check in one step, whether the number I need is already
[01:52.37–01:52.78] w385–w385 | there.
[01:52.78–01:54.65] w386–w389 | Now it is O(n).
[01:54.65–01:55.64] w390–w393 | This is the trade.
[01:55.64–01:57.45] w394–w400 | You use extra memory to save time.
[01:57.45–02:00.26] w401–w410 | And that brings us to the part most freshers forget.
[02:00.70–02:03.35] w411–w416 | Step three, always mention space complexity.
[02:03.35–02:08.60] w417–w430 | Space complexity means how much extra memory your code uses as the input grows.
[02:09.06–02:11.80] w431–w440 | In the hashmap answer, we store up to n numbers.
[02:11.80–02:13.57] w441–w445 | So, the space is O(n).
[02:13.57–02:16.35] w446–w454 | In the two loop answer, we store nothing extra.
[02:16.35–02:18.06] w455–w459 | So, the space is O(1).
[02:18.49–02:20.57] w460–w465 | A great answer sounds like this.
[02:20.57–02:24.07] w466–w474 | My first approach takes O(n)^2 time and O(1) space.
[02:24.07–02:26.86] w475–w483 | This second approach takes O(n) time and O(n) space.
[02:26.86–02:31.11] w484–w494 | I would choose the second one unless memory is very tight.
[02:31.11–02:32.06] w495–w497 | See the difference.
[02:32.06–02:33.95] w498–w504 | You did not just give a number.
[02:33.95–02:36.79] w505–w514 | You compared two options and chose one with a reason.
[02:37.30–02:38.94] w515–w519 | That is what interviews hire.
[02:39.39–02:41.22] w520–w524 | Before the ending, three traps.
[02:41.22–02:44.86] w525–w536 | Trap one, saying the answer is O(n) without counting the hidden loop.
[02:44.86–02:48.73] w537–w550 | A sort inside a loop or a search inside a loop is also work.
[02:48.73–02:50.79] w551–w555 | Check the functions you call.
[02:51.17–02:52.13] w556–w558 | Trap two, guessing.
[02:52.13–02:55.16] w559–w572 | If you are not sure, walk through the code step by step with a
[02:55.16–02:56.02] w573–w574 | small input.
[02:56.02–02:57.97] w575–w580 | It is fine to think aloud.
[02:58.43–03:00.43] w581–w587 | Trap three, saying the best case only.
[03:00.87–03:04.31] w588–w598 | Interviewers usually want the worst case, so say worst case clearly.
[03:04.75–03:08.06] w599–w611 | So, to sum up counter loops, spot the smarter way and say it.
[03:08.53–03:09.93] w612–w619 | And always mention space as well as time.
[03:09.93–03:13.99] w620–w633 | Now, I want to hear from you guys, which topic scares you more in
[03:13.99–03:15.07] w634–w635 | coding rounds?
[03:15.07–03:18.32] w636–w641 | Big O, Recursion or Dynamic Programming.
[03:18.32–03:22.06] w642–w655 | Comment one word and tell me how many problems you have practiced this month.
[03:22.42–03:25.56] w656–w669 | If this helped, like the video and subscribe so you don't miss the next
[03:25.56–03:26.17] w670–w670 | update.
