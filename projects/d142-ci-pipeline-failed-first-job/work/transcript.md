# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 03:25.08 · tokens: 693 · lines: 73
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.03–00:04.45] w0–w15 | You⁽?⁾ push your first pull request ten⁽?⁾ minutes later, a big red cross appears next to
L002 [00:04.44–00:08.00] w16–w26 | your name, and the message says, "Build failed." Your heart drops.
L003 [00:08.00–00:11.12] w27–w40 | You think everyone can see it, and you have no idea what you broke.
L004 [00:11.12–00:14.87] w41–w56 | If you are a fresher in a first tech⁽?⁾ job, stay for the next five minutes.
L005 [00:14.87–00:18.29] w57–w68 | I will give you three steps to handle a failed pipeline calmly.
L006 [00:18.29–00:21.72] w69–w82 | And the third step is the one that stops you from making it worse.
   … pause 0.98s
L007 [00:22.71–00:24.50] w83–w87 | First, what is this pipeline?
L008 [00:24.50–00:29.47] w88–w98 | Really, most teams use something called CI short for continuous integration.
L009 [00:29.49–00:33.45] w99–w114 | Every time you push code, a robot runs a list of checks on it, it builds
L010 [00:33.45–00:36.63] w115–w124 | a project, runs the tests, and checks the code style.
L011 [00:36.63–00:39.30] w125–w133 | If every check passes, you see a green tick.
L012 [00:39.30–00:41.16] w134–w141 | If one fails, you see a red cross.
   … pause 1.88s
L013 [00:43.04–00:43.99] w142–w145 | Here is the catch.
L014 [00:43.99–00:45.89] w146–w152 | The red cross is not a punishment.
L015 [00:45.89–00:49.46] w153–w165 | It is the robot telling you, before your senior sees the code, that
L016 [00:49.96–00:51.36] w166–w168 | something needs fixing.
L017 [00:51.86–00:57.39] w169–w184 | Every developer in the team gets red crosses, even the best ones, many times a week.
L018 [00:57.84–01:00.56] w185–w197 | So, a failed pipeline does not mean you are bad at your job.
L019 [01:00.56–01:02.01] w198–w203 | It means the system is working.
   … pause 0.62s
L020 [01:02.62–01:02.72] w204–w205 | Step 1.
   … pause 0.71s
L021 [01:03.43–01:06.17] w206–w213 | Read the first error, not the last one.
L022 [01:06.17–01:08.91] w214–w222 | Open the fail check, and look at the log.
L023 [01:08.91–01:12.40] w223–w233 | It can be hundreds of lines long, and that scares freshers.
L024 [01:12.83–01:14.09] w234–w237 | Do not scroll randomly.
L025 [01:14.49–01:17.23] w238–w247 | Look for the first line that says error⁽?⁾ or failed.
L026 [01:17.23–01:20.44] w248–w259 | Everything after it is often just a result of that one problem.
   … pause 0.78s
L027 [01:21.22–01:24.23] w260–w269 | Then, read the line slowly and answer three small questions.
L028 [01:24.26–01:28.03] w270–w280 | Which step failed, the build, the tests, or the style check?
L029 [01:28.46–01:29.30] w281–w285 | Which file and which line?
L030 [01:29.30–01:29.80] w286–w288 | And what does
   … pause 0.66s
L031 [01:30.46–01:32.13] w289–w292 | the message actually say?
L032 [01:32.49–01:36.04] w293–w308 | For example, if it says a test failed and shows a file name, you already know
L033 [01:36.04–01:36.75] w309–w311 | where to look.
L034 [01:36.75–01:41.32] w312–w327 | Most failures are small things, like a missing import, a test that expects the old value,
L035 [01:41.32–01:42.91] w328–w334 | or a space in the wrong place.
   … pause 0.81s
L036 [01:43.72–01:43.76] w335–w336 | Step 2.
   … pause 0.91s
L037 [01:44.66–01:46.97] w337–w344 | Run the same check on your own laptop.
L038 [01:46.97–01:49.48] w345–w353 | The pipeline runs commands that you can run too.
L039 [01:49.48–01:53.54] w354–w369 | Look in the project's readme file, or in the pipeline file, for the build and test
L040 [01:53.54–01:54.09] w370–w370 | commands.
L041 [01:54.12–01:57.43] w371–w383 | Run the same command on your machine if it fails there as well.
L042 [01:57.43–01:58.15] w384–w385 | Good news.
L043 [01:58.15–02:02.20] w386–w401 | You can fix it and test it quickly without waiting 10 minutes for the robot every
L044 [02:02.20–02:02.44] w402–w402 | time.
   … pause 0.68s
L045 [02:03.12–02:06.48] w403–w416 | If it passes on your laptop but fails in the pipeline, do not panic.
L046 [02:06.86–02:08.16] w417–w419 | This happens often.
L047 [02:08.16–02:12.28] w420–w435 | The usual reasons are a different version of the language, a file you forgot to add
L048 [02:12.28–02:15.58] w436–w447 | to the commit, or a setting that exists only on your machine.
L049 [02:15.58–02:19.81] w448–w463 | Mention this clearly when you ask for help because it tells your senior exactly where to
L050 [02:19.81–02:20.18] w464–w464 | look.
   … pause 0.84s
L051 [02:21.02–02:21.67] w465–w466 | Step 3.
L052 [02:21.67–02:25.77] w467–w481 | The one that saves you, fix the real problem, and never switch the check off.
L053 [02:25.77–02:27.44] w482–w486 | Make the smallest possible fix.
L054 [02:27.44–02:29.51] w487–w494 | Push again and wait for the green tick.
L055 [02:29.51–02:33.61] w495–w510 | Do not change 10 other things at the same time because then nobody can tell what
L056 [02:33.61–02:34.20] w511–w512 | fixed it.
   … pause 0.70s
L057 [02:34.90–02:38.92] w513–w528 | Now the trap, when the pipeline keeps failing, some people are tempted to delete the failing
L058 [02:38.92–02:39.57] w529–w530 | test, skip
L059 [02:40.06–02:43.03] w531–w540 | the check, or ask someone to approve the code anyway.
L060 [02:43.03–02:44.03] w541–w544 | Do not do this.
L061 [02:44.53–02:48.56] w545–w560 | A skip test today becomes a bug in front of the customer next month and⁽?⁾ your
L062 [02:48.56–02:49.64] w561–w565 | name is on that commit.
   … pause 0.66s
L063 [02:50.30–02:54.42] w566–w581 | If you are stuck for 30 minutes, ask share the link to the failed run, what
L064 [02:54.42–02:57.12] w582–w591 | you already tried, and what you think the cause is.
L065 [02:57.68–03:02.01] w592–w607 | A question like that gets answered in 2 minutes because your senior does not have to
L066 [03:02.01–03:02.92] w608–w610 | start from 0.
   … pause 1.10s
L067 [03:04.02–03:07.85] w611–w624 | So to sum up, a red⁽?⁾ cross is an early warning, not a verdict.
L068 [03:07.85–03:11.76] w625–w640 | Read the first error, run the same check on your laptop, and fix it small without
L069 [03:11.76–03:13.20] w641–w645 | ever switching the check off.
L070 [03:13.20–03:14.61] w646–w652 | Now I want to hear from you.
L071 [03:14.61–03:18.51] w653–w667 | What was the strangest error message you have seen in your project or college work?
L072 [03:18.54–03:20.96] w668–w677 | Comment it below and I will read the best ones.
L073 [03:20.96–03:24.84] w678–w692 | If this helped, like the video and subscribe so you don't miss the next update.

## Long silences (≥0.8s, -35dB)

- 00:21.72–00:22.71 (0.98s)
- 00:41.28–00:43.04 (1.76s)
- 01:43.75–01:44.66 (0.92s)
- 02:20.18–02:21.02 (0.84s)
- 03:03.06–03:04.02 (0.95s)
