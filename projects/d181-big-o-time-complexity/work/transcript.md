# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 03:29.62 · tokens: 671 · lines: 84
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.03–00:00.98] w0–w2 | Your⁽?⁾ code works.
L002 [00:00.98–00:02.22] w3–w5 | The interviewer smiles.
L003 [00:02.22–00:06.50] w6–w19 | And then, they ask one question that makes half of all freshers go silent.
L004 [00:06.50–00:08.36] w20–w26 | What is the time complexity of this?
L005 [00:08.36–00:12.14] w27–w41 | If you are a fresher preparing for coding rounds, stay for the next five minutes.
L006 [00:12.14–00:15.73] w42–w57 | I will give you three steps to answer this question in plain words, even if Big
L007 [00:15.73–00:17.14] w58–w62 | O has always confused you.
L008 [00:17.14–00:20.64] w63–w78 | And the third step is the one that separates a good answer from a great one.
   … pause 0.72s
L009 [00:21.36–00:23.80] w79–w85 | First, what does time complexity actually mean?
L010 [00:23.80–00:25.08] w86–w90 | It does not mean seconds.
L011 [00:25.08–00:28.29] w91–w100 | Your laptop and the interviewer's laptop run at different speeds.
L012 [00:28.32–00:29.84] w101–w104 | Time complexity means this.
L013 [00:29.84–00:33.44] w105–w117 | When the input gets bigger, how much more work does your code do?
L014 [00:33.44–00:34.23] w118–w120 | That is all.
L015 [00:34.23–00:38.37] w121–w136 | If you have 10 items or 10 lakh items, does the work grow slowly or does
L016 [00:38.37–00:39.19] w137–w138 | it explode?
L017 [00:39.76–00:42.96] w139–w149 | Big O is just the short way of writing that growth.
L018 [00:42.96–00:46.18] w150–w160 | So, when someone asks the time complexity, they are really asking.
L019 [00:46.18–00:48.20] w161–w167 | What happens when the input becomes huge?
L020 [00:48.20–00:49.92] w168–w172 | Step one, count the loops.
L021 [00:49.92–00:53.78] w173–w188 | If your code has no loop and does one thing, like reading the first item of
L022 [00:53.78–00:57.37] w189–w200 | a list, the work stays the same, however big the input is.
L023 [00:57.37–00:59.89] w201–w207 | We call that O(1) or constant time.
   … pause 0.72s
L024 [01:00.61–01:04.70] w208–w223 | If your code has one loop that goes through every item once, the work grows in
L025 [01:04.70–01:05.80] w224–w227 | step with the input.
L026 [01:06.26–01:08.50] w228–w233 | Double the items, double the work.
L027 [01:08.50–01:10.30] w234–w239 | That is O(n) or linear time.
L028 [01:10.30–01:14.76] w240–w255 | If you have a loop inside a loop, both going through the items, the work grows
L029 [01:14.76–01:15.80] w256–w257 | much faster.
L030 [01:15.80–01:17.80] w258–w263 | 10 items means a hundred steps.
L031 [01:18.18–01:20.25] w264–w270 | A thousand items means a million steps.
L032 [01:20.64–01:24.86] w271–w283 | That is O(n)^2 and it is the one interviewers want you to notice.
   … pause 0.65s
L033 [01:25.50–01:28.40] w284–w295 | Say it out loud while you point at the code one⁽?⁾ loop.
L034 [01:28.40–01:30.33] w296–w300 | So, O(n) to⁽?⁾ nested loops.
L035 [01:30.33–01:32.51] w301–w302 | So, O(n)^2.
L036 [01:32.51–01:34.19] w303–w311 | Step two, spot the smarter way and say it.
L037 [01:34.19–01:38.05] w312–w327 | Suppose the question is, find two numbers in a list that add up to a target.
L038 [01:38.05–01:40.95] w328–w336 | Your first idea is two loops checking every pair.
L039 [01:40.95–01:42.88] w337–w342 | That works and it is O(n)^2.
L040 [01:42.88–01:43.86] w343–w346 | Do not hide it.
L041 [01:43.86–01:44.81] w347–w348 | Say it.
   … pause 0.99s
L042 [01:45.80–01:47.49] w349–w354 | Then say, I can do better.
L043 [01:47.49–01:51.38] w355–w370 | If I store the numbers I have seen in a hashmap, I only need one loop.
L044 [01:51.38–01:54.18] w371–w385 | Because I can check in one step, whether the number I need is already there.
L045 [01:54.18–01:56.05] w386–w389 | Now it is O(n).
L046 [01:56.05–01:57.04] w390–w393 | This is the trade.
L047 [01:57.04–01:58.85] w394–w400 | You use extra memory to save time.
L048 [01:58.85–02:01.66] w401–w410 | And that brings us to the part most freshers forget.
   … pause 0.75s
L049 [02:02.40–02:05.05] w411–w416 | Step three, always mention space complexity.
L050 [02:05.05–02:06.61] w417–w421 | Space complexity means how much
L051 [02:07.10–02:10.30] w422–w430 | extra memory your code uses as the input grows.
L052 [02:10.82–02:13.56] w431–w440 | In the hashmap answer, we store up to n numbers.
L053 [02:13.56–02:15.34] w441–w445 | So, the space is O(n).
L054 [02:15.34–02:18.11] w446–w454 | In the two loop answer, we store nothing extra.
L055 [02:18.11–02:18.91] w455–w457 | So, the space
L056 [02:19.40–02:19.82] w458–w459 | is O(1).
   … pause 0.63s
L057 [02:20.46–02:22.54] w460–w465 | A great answer sounds like this.
L058 [02:22.54–02:26.03] w466–w474 | My first approach takes O(n)^2 time and O(1) space.
L059 [02:26.03–02:28.82] w475–w483 | This second approach takes O(n) time and O(n) space.
L060 [02:28.82–02:29.70] w484–w486 | I would choose
L061 [02:30.24–02:33.14] w487–w494 | the second one unless memory is very tight.
L062 [02:33.14–02:34.09] w495–w497 | See the difference.
L063 [02:34.09–02:35.98] w498–w504 | You did not just give a number.
L064 [02:35.98–02:38.83] w505–w514 | You compared two options and chose one with a reason.
L065 [02:39.33–02:40.97] w515–w519 | That is what interviews hire.
   … pause 0.75s
L066 [02:41.73–02:43.55] w520–w524 | Before the ending, three traps.
L067 [02:43.55–02:47.19] w525–w536 | Trap one, saying the answer is O(n) without counting the hidden loop.
L068 [02:47.19–02:51.06] w537–w550 | A sort inside a loop or a search inside a loop is also work.
L069 [02:51.06–02:53.13] w551–w555 | Check the functions you call.
L070 [02:53.51–02:54.46] w556–w558 | Trap⁽?⁾ two, guessing.
L071 [02:54.46–02:58.35] w559–w574 | If you are not sure, walk through the code step by step with a small input.
L072 [02:58.35–03:00.30] w575–w580 | It is fine to think aloud.
   … pause 0.99s
L073 [03:01.29–03:03.30] w581–w587 | Trap three, saying the best case only.
L074 [03:03.73–03:07.17] w588–w598 | Interviewers usually want the worst case, so say worst case clearly.
   … pause 0.61s
L075 [03:07.78–03:11.10] w599–w611 | So, to sum up counter⁽?⁾ loops, spot the smarter way and say it.
L076 [03:11.56–03:12.96] w612–w619 | And always mention space as well as time.
L077 [03:12.96–03:13.75] w620–w623 | Now, I want to
L078 [03:14.28–03:15.65] w624–w629 | hear from you guys, which topic⁽?⁾
L079 [03:16.11–03:18.20] w630–w635 | scares you more in coding rounds?
L080 [03:18.20–03:19.15] w636–w637 | Big O,
L081 [03:19.60–03:21.45] w638–w641 | Recursion or Dynamic Programming.
L082 [03:21.45–03:25.19] w642–w655 | Comment one word and tell me how many problems you have practiced this month.
L083 [03:25.55–03:27.63] w656–w666 | If this helped, like the video and subscribe so you don't
L084 [03:28.09–03:29.30] w667–w670 | miss the next update.

## Long silences (≥0.8s, -35dB)

- 01:44.81–01:45.80 (0.99s)
- 03:00.35–03:01.29 (0.95s)
