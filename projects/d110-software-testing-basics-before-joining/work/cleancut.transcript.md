# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.04–00:03.55] w0–w13 | Your code works on your laptop, then it breaks the team's build, and everyone
[00:03.55–00:05.54] w14–w20 | sees your name next to the failure.
[00:05.54–00:07.84] w21–w30 | Most pressures have never been taught how to stop that.
[00:07.84–00:11.73] w31–w44 | If you're waiting to join, this video explains software testing in plain words in
[00:11.73–00:12.60] w45–w46 | three ideas.
[00:12.60–00:16.82] w47–w60 | Stay till the end because the third idea decides whether your senior trusts your
[00:16.82–00:17.33] w61–w61 | code.
[00:17.79–00:18.76] w62–w64 | Idea number one.
[00:18.76–00:22.02] w65–w78 | A test is a small piece of code that checks whether your other code
[00:22.02–00:23.45] w79–w82 | gives the right answer.
[00:23.81–00:26.21] w83–w93 | Say you wrote a function that adds one to a number.
[00:26.68–00:29.23] w94–w102 | The test calls it with three, and expects four.
[00:29.23–00:31.35] w103–w110 | If the answer is four, the test passes.
[00:31.35–00:34.59] w111–w123 | If not, it fails, and it tells you exactly which line is wrong.
[00:35.03–00:35.82] w124–w127 | Why does this matter?
[00:35.82–00:39.17] w128–w141 | Because the team does not check your work by clicking around for an hour.
[00:39.17–00:43.12] w142–w155 | The computer runs hundreds of tests in a few seconds, every time anyone changes
[00:43.12–00:43.81] w156–w156 | anything.
[00:43.81–00:46.60] w157–w167 | That is how a team can move fast without breaking things.
[00:46.60–00:50.76] w168–w180 | So, in a tech company, code without tests is treated as unfinished code.
[00:51.23–00:52.20] w181–w183 | Idea number two.
[00:52.20–00:53.47] w184–w189 | Not all tests are the same.
[00:53.51–00:57.66] w190–w203 | They sit in three layers, and you will hear this called the test pyramid.
[00:57.66–00:59.00] w204–w209 | At the bottom are unit tests.
[00:59.00–01:01.93] w210–w219 | Each one checks one small piece like a single function.
[01:01.93–01:05.89] w220–w232 | They are tiny and very fast, so a team has lots of them.
[01:06.37–01:08.33] w233–w238 | In the middle are integration tests.
[01:08.33–01:12.39] w239–w252 | These check that two parts work together, for example, your code and the database.
[01:12.39–01:14.09] w253–w258 | At the top are end-to-end tests.
[01:14.09–01:17.48] w259–w270 | These act like a real user opening the app and clicking through.
[01:17.48–01:20.86] w271–w283 | They are slow and break easily, so a good team keeps very few.
[01:21.34–01:22.49] w284–w287 | The rule is simple.
[01:22.49–01:25.80] w288–w297 | Many small tests, some medium tests, very few big tests.
[01:25.80–01:29.47] w298–w311 | Themes that do it, the other way round end up waiting a long time
[01:29.47–01:32.73] w312–w320 | for every check, and people stop trusting the results.
[01:33.21–01:36.60] w321–w332 | As a fresher, the tests you will write first are unit tests.
[01:37.05–01:40.51] w333–w346 | Let me show you how small a first test really is using Python's popular
[01:40.51–01:41.97] w347–w349 | tool called PyTips.
[01:41.97–01:44.50] w350–w355 | You write a function named tests_something.
[01:44.53–01:48.15] w356–w369 | Inside it you use the word assert, which means I claim this is true.
[01:48.15–01:50.92] w370–w376 | For example, assert the function with 3=5.
[01:50.92–01:53.11] w377–w382 | Then you run the command pystick.
[01:53.56–01:57.04] w383–w396 | If the claim is wrong, pystick shows a failure and it prints the real
[01:57.04–01:57.85] w397–w398 | value 4.
[01:57.85–02:00.28] w399–w405 | Next to the value you expected, 5.
[02:00.73–02:03.44] w406–w418 | It tells you what went wrong, so you do not have to guess.
[02:03.44–02:06.58] w419–w429 | Java teams use a tool called JUnit in the same way.
[02:07.02–02:09.52] w430–w438 | The names change, but the idea stays the same.
[02:09.52–02:11.60] w439–w445 | Call the code, then assert the result.
[02:12.07–02:13.15] w446–w448 | Idea number 3.
[02:13.15–02:14.76] w449–w453 | Tests are not extra work.
[02:14.76–02:16.91] w454–w461 | They protect you before you change old code.
[02:16.91–02:18.22] w462–w465 | Run the existing tests.
[02:18.63–02:20.97] w466–w475 | If they all pass, you have a saved starting point.
[02:20.97–02:22.58] w476–w481 | After you change, run them again.
[02:22.58–02:26.63] w482–w495 | If something fails, you broke it, and you found out in seconds, not after
[02:26.63–02:27.40] w496–w496 | release.
[02:27.86–02:29.92] w497–w503 | Here is the habit that impresses seniors.
[02:29.92–02:33.06] w504–w517 | When you fix a bug, first write a test that fails because of the
[02:33.06–02:33.52] w518–w518 | bug.
[02:33.52–02:35.84] w519–w526 | Then fix the code until the test passes.
[02:36.29–02:40.14] w527–w540 | That bug can never quietly come back, and one trap, never delete or switch
[02:40.14–02:42.93] w541–w550 | off a failing test just to make the build green.
[02:43.39–02:44.52] w551–w556 | A failing test is the alarm.
[02:44.52–02:46.49] w557–w562 | Find out why it is ringing.
[02:46.93–02:48.66] w563–w570 | So what should you do before you join?
[02:48.66–02:50.38] w571–w576 | Pick one language you already know.
[02:50.38–02:53.63] w577–w587 | Install its test tool, pysticks for python or JUnit for java.
[02:53.63–02:57.99] w588–w601 | Write three tiny tests for any function you made in college, one normal case,
[02:57.99–03:00.09] w602–w608 | one empty input, and one wrong input.
[03:00.09–03:03.88] w609–w622 | Then run them and break one on purpose to see how a failure looks.
[03:04.31–03:06.28] w623–w630 | Do not try to learn every testing tool.
[03:06.28–03:07.98] w631–w636 | Your team will show you theirs.
[03:07.98–03:10.94] w637–w650 | What they expect is that you are not afraid of tests and that you
[03:10.94–03:12.48] w651–w655 | run them before you push.
[03:12.94–03:13.80] w656–w657 | Quick recap.
[03:13.80–03:15.42] w658–w664 | A test is code that checks code.
[03:15.42–03:18.64] w665–w674 | Many small tests, few big ones, and tests protect you.
[03:18.64–03:20.62] w675–w680 | So run them before you push.
[03:21.06–03:22.54] w681–w687 | Now tell me in the comments guys.
[03:22.54–03:24.42] w688–w695 | Have you ever written a test in college?
[03:24.42–03:25.46] w696–w698 | Yes or no?
[03:25.46–03:28.42] w699–w710 | Comment your answer and I will reply to the most common one.
[03:28.42–03:31.69] w711–w724 | If this helped you, press like and subscribe to crack IT so you do
[03:31.69–03:33.42] w725–w729 | not miss the next update.
[03:33.42–03:34.42] w730–w735 | See you in the next video.
