# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 03:41.28 · tokens: 736 · lines: 82
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.04–00:03.92] w0–w15 | Your⁽?⁾ code works on your laptop, then it breaks the team's build, and everyone sees your
L002 [00:03.92–00:05.54] w16–w20 | name next to the failure.
L003 [00:05.54–00:07.84] w21–w30 | Most pressures have never been taught how to stop that.
L004 [00:07.84–00:12.59] w31–w46 | If you're waiting to join, this video explains software testing in plain words in three ideas.
L005 [00:12.59–00:17.33] w47–w61 | Stay till the end because the third idea decides whether your senior trusts your code.
   … pause 0.89s
L006 [00:18.22–00:19.19] w62–w64 | Idea number one.
L007 [00:19.19–00:23.01] w65–w80 | A test is a small piece of code that checks whether your other code gives the
L008 [00:23.01–00:23.89] w81–w82 | right answer.
L009 [00:24.24–00:26.64] w83–w93 | Say you wrote a function that adds one to a number.
L010 [00:27.11–00:29.67] w94–w102 | The test calls it with three, and expects four.
L011 [00:29.67–00:31.79] w103–w110 | If the answer is four, the test passes.
L012 [00:31.79–00:32.71] w111–w114 | If not, it fails,
L013 [00:33.28–00:35.16] w115–w123 | and it tells you exactly which line is wrong.
   … pause 0.64s
L014 [00:35.80–00:36.59] w124–w127 | Why does this matter?
L015 [00:36.59–00:39.94] w128–w141 | Because the team does not check your work by clicking around for an hour.
L016 [00:39.94–00:44.57] w142–w156 | The computer runs hundreds of tests in a few seconds, every time anyone changes anything.
L017 [00:44.57–00:47.37] w157–w167 | That is how a team can move fast without breaking things.
L018 [00:47.37–00:51.53] w168–w180 | So, in a tech company, code without tests is treated as unfinished code.
   … pause 0.83s
L019 [00:52.36–00:53.33] w181–w183 | Idea number two.
L020 [00:53.33–00:54.61] w184–w189 | Not all tests are the same.
L021 [00:54.64–00:58.80] w190–w203 | They sit in three layers, and you will hear this called the test pyramid.
L022 [00:58.80–01:00.13] w204–w209 | At the bottom are unit tests.
L023 [01:00.13–01:03.06] w210–w219 | Each one checks one small piece like a single function.
L024 [01:03.06–01:07.03] w220–w232 | They are tiny and very fast, so a team has lots of them.
   … pause 1.01s
L025 [01:08.04–01:10.00] w233–w238 | In the middle are integration tests.
L026 [01:10.00–01:14.06] w239–w252 | These check that two parts work together, for example, your code and the database.
L027 [01:14.06–01:15.75] w253–w258 | At the top are end-to-end tests.
L028 [01:15.75–01:19.14] w259–w270 | These act like a real user opening the app and clicking through.
L029 [01:19.14–01:22.53] w271–w283 | They are slow and break easily, so a good team keeps very few.
L030 [01:23.10–01:24.26] w284–w287 | The rule is simple.
L031 [01:24.26–01:27.57] w288–w297 | Many small tests, some medium tests, very few big tests.
L032 [01:27.57–01:31.77] w298–w313 | Themes that do it, the other way round end up waiting a long time for every
L033 [01:31.77–01:34.50] w314–w320 | check, and people stop trusting the results.
L034 [01:35.04–01:36.93] w321–w328 | As a fresher, the tests you will write
L035 [01:37.41–01:38.44] w329–w332 | first are unit tests.
   … pause 0.74s
L036 [01:39.18–01:43.32] w333–w348 | Let me show you how small a first test really is using Python's popular tool called
L037 [01:43.32–01:44.10] w349–w349 | PyTips.
L038 [01:44.10–01:46.63] w350–w355 | You write a function named tests_something.
L039 [01:46.67–01:50.29] w356–w369 | Inside it you⁽?⁾ use the word assert, which means I⁽?⁾ claim this is true.
L040 [01:50.29–01:53.06] w370–w376 | For example, assert the function with 3=5.
L041 [01:53.06–01:55.25] w377–w382 | Then you run the command pystick.
   … pause 0.71s
L042 [01:55.96–02:00.25] w383–w398 | If the claim is wrong, pystick shows a failure and it prints the real value 4.⁽?⁾
L043 [02:00.25–02:02.69] w399–w405 | Next to the value you expected, 5.
   … pause 0.61s
L044 [02:03.30–02:06.00] w406–w418 | It tells you what went wrong, so you do not have to guess.
L045 [02:06.00–02:09.15] w419–w429 | Java teams use a tool called JUnit in the same way.
   … pause 0.77s
L046 [02:09.92–02:12.42] w430–w438 | The names change, but the idea stays the same.
L047 [02:12.42–02:14.50] w439–w445 | Call the code, then assert the result.
   … pause 0.93s
L048 [02:15.43–02:16.51] w446–w448 | Idea number⁽?⁾ 3.
L049 [02:16.51–02:18.12] w449–w453 | Tests are not extra work.
L050 [02:18.12–02:20.28] w454–w461 | They protect you before you change old code.
L051 [02:20.28–02:21.58] w462–w465 | Run the existing tests.
L052 [02:22.00–02:24.34] w466–w475 | If they all pass, you have a saved starting point.
L053 [02:24.34–02:25.94] w476–w481 | After you change, run them again.
L054 [02:25.94–02:30.77] w482–w496 | If something fails, you broke it, and you found out in seconds, not after release.
   … pause 1.19s
L055 [02:31.96–02:34.02] w497–w503 | Here is the habit that impresses seniors.
L056 [02:34.02–02:37.62] w504–w518 | When you fix a bug, first write a test that fails because of the bug.
L057 [02:37.62–02:39.94] w519–w526 | Then fix the code until the test passes.
   … pause 0.62s
L058 [02:40.56–02:43.15] w527–w537 | That bug can never quietly come back, and one trap, never
L059 [02:43.62–02:47.19] w538–w550 | delete or switch off a failing test just to make the build green.
   … pause 0.66s
L060 [02:47.85–02:48.98] w551–w556 | A failing test is the alarm.
L061 [02:48.98–02:50.95] w557–w562 | Find out why it is ringing.
   … pause 1.25s
L062 [02:52.20–02:53.93] w563–w570 | So what should you do before you join?
L063 [02:53.93–02:55.65] w571–w576 | Pick one language you already know.
L064 [02:55.65–02:58.90] w577–w587 | Install its test tool, pysticks for python or JUnit for java.
L065 [02:58.90–03:03.73] w588–w603 | Write three⁽?⁾ tiny tests for any function you made in college, one normal case, one empty
L066 [03:03.73–03:05.35] w604–w608 | input, and one wrong input.
L067 [03:05.35–03:09.15] w609–w622 | Then run them and break one on purpose to see how a failure looks.
   … pause 0.76s
L068 [03:09.91–03:11.88] w623–w630 | Do not try to learn every testing tool.
L069 [03:11.88–03:13.58] w631–w636 | Your team will show you theirs.
L070 [03:13.58–03:16.97] w637–w652 | What they expect is that you are not afraid of tests and that you run them
L071 [03:16.97–03:18.08] w653–w655 | before you push.
   … pause 0.76s
L072 [03:18.84–03:19.70] w656–w657 | Quick recap.
L073 [03:19.70–03:21.32] w658–w664 | A test is code that checks code.
L074 [03:21.32–03:24.54] w665–w674 | Many small tests, few big ones, and tests protect you.
L075 [03:24.54–03:26.52] w675–w680 | So run them before you push.
   … pause 1.24s
L076 [03:27.76–03:29.24] w681–w687 | Now tell me in the comments guys.
L077 [03:29.24–03:31.12] w688–w695 | Have you ever written a test in college?
L078 [03:31.12–03:32.16] w696–w698 | Yes or no?
L079 [03:32.16–03:35.12] w699–w710 | Comment your answer and I will reply to the most common one.
L080 [03:35.12–03:38.86] w711–w726 | If this helped you, press like and subscribe to crack IT⁽?⁾ so you do not miss
L081 [03:38.86–03:40.12] w727–w729 | the next update.
L082 [03:40.12–03:41.12] w730–w735 | See you in the next video.

## Long silences (≥0.8s, -35dB)

- 01:07.03–01:07.99 (0.96s)
- 02:14.50–02:15.43 (0.93s)
- 02:30.77–02:31.81 (1.04s)
- 02:50.95–02:52.16 (1.21s)
- 03:26.52–03:27.73 (1.21s)
