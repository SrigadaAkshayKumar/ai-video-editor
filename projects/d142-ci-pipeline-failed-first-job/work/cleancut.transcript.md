# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.03–00:04.07] w0–w13 | You push your first pull request ten minutes later, a big red cross appears
[00:04.07–00:08.00] w14–w26 | next to your name, and the message says, "Build failed." Your heart drops.
[00:08.00–00:11.12] w27–w40 | You think everyone can see it, and you have no idea what you broke.
[00:11.12–00:13.95] w41–w54 | If you are a fresher in a first tech job, stay for the next
[00:13.93–00:14.87] w55–w56 | five minutes.
[00:14.87–00:18.29] w57–w68 | I will give you three steps to handle a failed pipeline calmly.
[00:18.29–00:21.72] w69–w82 | And the third step is the one that stops you from making it worse.
[00:22.17–00:23.96] w83–w87 | First, what is this pipeline?
[00:23.96–00:28.93] w88–w98 | Really, most teams use something called CI short for continuous integration.
[00:28.95–00:32.43] w99–w112 | Every time you push code, a robot runs a list of checks on it,
[00:32.43–00:36.09] w113–w124 | it builds a project, runs the tests, and checks the code style.
[00:36.09–00:38.77] w125–w133 | If every check passes, you see a green tick.
[00:38.77–00:40.63] w134–w141 | If one fails, you see a red cross.
[00:41.08–00:42.02] w142–w145 | Here is the catch.
[00:42.02–00:43.92] w146–w152 | The red cross is not a punishment.
[00:43.92–00:48.45] w153–w166 | It is the robot telling you, before your senior sees the code, that something
[00:48.45–00:49.33] w167–w168 | needs fixing.
[00:49.83–00:54.75] w169–w182 | Every developer in the team gets red crosses, even the best ones, many times
[00:54.75–00:55.35] w183–w184 | a week.
[00:55.81–00:58.53] w185–w197 | So, a failed pipeline does not mean you are bad at your job.
[00:58.53–00:59.97] w198–w203 | It means the system is working.
[01:00.42–01:00.52] w204–w205 | Step one.
[01:00.96–01:03.70] w206–w213 | Read the first error, not the last one.
[01:03.70–01:06.45] w214–w222 | Open the failed check, and look at the log.
[01:06.45–01:09.94] w223–w233 | It can be hundreds of lines long, and that scares freshers.
[01:10.36–01:11.62] w234–w237 | Do not scroll randomly.
[01:12.03–01:14.76] w238–w247 | Look for the first line that says error or failed.
[01:14.76–01:17.97] w248–w259 | Everything after it is often just a result of that one problem.
[01:18.42–01:21.43] w260–w269 | Then, read the line slowly and answer three small questions.
[01:21.46–01:25.23] w270–w280 | Which step failed, the build, the tests, or the style check?
[01:25.66–01:26.50] w281–w285 | Which file and which line?
[01:26.50–01:29.13] w286–w292 | And what does the message actually say?
[01:29.49–01:32.49] w293–w306 | For example, if it says a test failed and shows a file name, you
[01:32.49–01:33.75] w307–w311 | already know where to look.
[01:33.75–01:37.73] w312–w325 | Most failures are small things, like a missing import, a test that expects the
[01:37.73–01:39.91] w326–w334 | old value, or a space in the wrong place.
[01:40.35–01:40.39] w335–w336 | Step two.
[01:40.83–01:43.13] w337–w344 | Run the same check on your own laptop.
[01:43.13–01:45.65] w345–w353 | The pipeline runs commands that you can run too.
[01:45.65–01:49.33] w354–w367 | Look in the project's readme file, or in the pipeline file, for the build
[01:49.33–01:50.26] w368–w370 | and test commands.
[01:50.29–01:53.60] w371–w383 | Run the same command on your machine if it fails there as well.
[01:53.60–01:54.31] w384–w385 | Good news.
[01:54.31–01:57.77] w386–w399 | You can fix it and test it quickly without waiting ten minutes for the
[01:57.77–01:58.61] w400–w402 | robot every time.
[01:59.05–02:02.41] w403–w416 | If it passes on your laptop but fails in the pipeline, do not panic.
[02:02.80–02:04.09] w417–w419 | This happens often.
[02:04.09–02:08.04] w420–w433 | The usual reasons are a different version of the language, a file you forgot
[02:08.04–02:11.51] w434–w447 | to add to the commit, or a setting that exists only on your machine.
[02:11.51–02:15.42] w448–w461 | Mention this clearly when you ask for help because it tells your senior exactly
[02:15.42–02:16.11] w462–w464 | where to look.
[02:16.56–02:17.20] w465–w466 | Step three.
[02:17.20–02:20.98] w467–w480 | The one that saves you, fix the real problem, and never switch the check
[02:20.98–02:21.30] w481–w481 | off.
[02:21.30–02:22.97] w482–w486 | Make the smallest possible fix.
[02:22.97–02:25.04] w487–w494 | Push again and wait for the green tick.
[02:25.04–02:28.73] w495–w508 | Do not change ten other things at the same time because then nobody can
[02:28.73–02:29.73] w509–w512 | tell what fixed it.
[02:30.20–02:33.73] w513–w526 | Now the trap, when the pipeline keeps failing, some people are tempted to delete
[02:33.73–02:38.33] w527–w540 | the failing test, skip the check, or ask someone to approve the code anyway.
[02:38.33–02:39.33] w541–w544 | Do not do this.
[02:39.80–02:43.44] w545–w558 | A skipped test today becomes a bug in front of the customer next month
[02:43.44–02:44.91] w559–w565 | and your name is on that commit.
[02:45.37–02:48.88] w566–w579 | If you are stuck for thirty minutes, ask share the link to the failed
[02:48.88–02:52.19] w580–w591 | run, what you already tried, and what you think the cause is.
[02:52.61–02:56.62] w592–w605 | A question like that gets answered in two minutes because your senior does not
[02:56.62–02:57.85] w606–w610 | have to start from 0.
[02:58.28–03:02.11] w611–w624 | So to sum up, a red cross is an early warning, not a verdict.
[03:02.11–03:05.31] w625–w638 | Read the first error, run the same check on your laptop, and fix it
[03:05.31–03:07.47] w639–w645 | small without ever switching the check off.
[03:07.47–03:08.87] w646–w652 | Now I want to hear from you.
[03:08.87–03:12.32] w653–w666 | What was the strangest error message you have seen in your project or college
[03:12.32–03:12.77] w667–w667 | work?
[03:12.80–03:15.23] w668–w677 | Comment it below and I will read the best ones.
[03:15.23–03:18.53] w678–w691 | If this helped, like the video and subscribe so you don't miss the next
[03:18.53–03:19.11] w692–w692 | update.
