# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 04:07.94 · tokens: 807 · lines: 86
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.03–00:04.24] w0–w15 | Your first week on a software project, your lead says, "Pull the latest code, make a
L002 [00:04.24–00:08.92] w16–w31 | branch, and push your change," and you realize you have only ever copied project folders into
L003 [00:08.92–00:09.71] w32–w34 | a pen drive.
L004 [00:09.71–00:13.99] w35–w49 | This video is for every fresher who has joined or will join a tech company.
L005 [00:13.99–00:17.74] w50–w65 | By the end, you'll know five Git habits that cover most of what you do in
L006 [00:17.72–00:21.87] w66–w81 | the first month, and the fifth one protects you from the mistake that every teammate can
L007 [00:21.87–00:22.26] w82–w82 | see.
   … pause 0.64s
L008 [00:22.90–00:23.58] w83–w84 | Habit 1.⁽?⁾
L009 [00:24.00–00:24.90] w85–w88 | Look before you act.
L010 [00:25.43–00:27.66] w89–w95 | Git keeps the history of a project.
L011 [00:27.69–00:31.89] w96–w108 | So many people can work on the same code without overwriting each other.
L012 [00:31.89–00:35.56] w109–w120 | You first copy the project to your laptop with the clone command.
L013 [00:35.56–00:37.48] w121–w127 | That gives you your own full copy.
L014 [00:38.08–00:40.78] w128–w134 | Then, before anything else, run Git status.
L015 [00:40.78–00:44.91] w135–w150 | It tells you which branch you are on, which files you changed, and what is ready
L016 [00:44.91–00:45.71] w151–w153 | to be saved.
L017 [00:45.71–00:48.09] w154–w162 | Two seconds, and you know exactly where you stand.
L018 [00:48.09–00:49.13] w163–w166 | Make it a habit.
L019 [00:49.13–00:52.55] w167–w177 | Run Git status before you start, and again, before every save.
L020 [00:52.55–00:56.44] w178–w189 | Most beginner confusion in Git disappears when you read what status says.
   … pause 0.78s
L021 [00:57.22–00:57.91] w190–w191 | Habit 2.
L022 [00:57.91–01:00.21] w192–w198 | Never work directly on the main branch.
L023 [01:00.21–01:02.04] w199–w204 | A branch is your private lane.
L024 [01:02.04–01:04.98] w205–w215 | Main is the shared line that the whole team builds from.
L025 [01:04.98–01:08.68] w216–w231 | When your lead gives you a task, first create a new branch for it with a
L026 [01:08.67–01:11.26] w232–w242 | clear name like the task number and two or three words.
L027 [01:11.26–01:14.60] w243–w256 | The command is git⁽?⁾ switch with the flag C and then the branch name.
   … pause 0.72s
L028 [01:15.32–01:16.35] w257–w260 | Why does this matter?
L029 [01:16.35–01:19.29] w261–w270 | If your change is wrong, only your lane is affected.
L030 [01:19.29–01:24.12] w271–w285 | Main stays safe, and a senior can review your work before it joins everyone else's.
L031 [01:24.12–01:25.31] w286–w290 | And here is the catch.
L032 [01:25.34–01:29.82] w291–w306 | Many freshers start typing on main because it is the branch they land on after clone.
L033 [01:29.82–01:32.12] w307–w314 | Check the branch name in Git status first.
   … pause 0.88s
L034 [01:33.00–01:33.88] w315–w316 | Habit 3.
L035 [01:33.88–01:37.00] w317–w325 | Save your work in small commits with clear messages.
L036 [01:37.00–01:38.84] w326–w331 | Saving in Git has two steps.
   … pause 0.81s
L037 [01:39.65–01:42.82] w332–w343 | First, Git add 2g's⁽?⁾ which change files going to the next save.
L038 [01:42.82–01:45.03] w344–w351 | Then Git commit saves them with a message.
L039 [01:45.52–01:47.70] w352–w359 | The message is the part freshers get wrong.
L040 [01:48.11–01:51.77] w360–w370 | A message like changes or final fix tells your team nothing.
L041 [01:51.77–01:54.19] w371–w380 | Write what you did and why in one short line.
L042 [01:54.22–01:56.92] w381–w390 | For example, add email check to the sign up⁽?⁾ form.
   … pause 1.24s
L043 [01:58.16–01:59.98] w391–w396 | Keep each commit to one idea.
L044 [02:00.43–02:02.33] w397–w402 | Small commits are easy to review.
L045 [02:02.75–02:06.03] w403–w414 | And if one is wrong, your lead can undo just that one.
L046 [02:06.49–02:07.65] w415–w418 | And one more rule.
L047 [02:07.65–02:10.13] w419–w427 | Before you add, look at the list of files.
L048 [02:10.63–02:12.84] w428–w436 | Do not add files you never meant to change.
   … pause 0.88s
L049 [02:13.72–02:14.44] w437–w438 | Habit 4.
L050 [02:14.44–02:16.59] w439–w446 | Pull before you push while you were working.
L051 [02:16.59–02:18.90] w447–w452 | Your teammates were also saving changes.
L052 [02:18.90–02:21.85] w453–w461 | Git pull brings their latest work onto your laptop.
L053 [02:21.88–02:25.83] w462–w475 | Git push sends your commits to the shared server so others can see them.
L054 [02:25.83–02:30.05] w476–w489 | If you push without pulling first, Git may refuse, saying your copy is behind.
L055 [02:30.05–02:30.93] w490–w492 | Do not panic.
L056 [02:30.93–02:33.32] w493–w501 | Run Git pull and Git joins the two histories.
   … pause 0.85s
L057 [02:34.17–02:37.94] w502–w513 | Sometimes two⁽?⁾ people change the same line and Git shows a conflict.
L058 [02:37.94–02:41.24] w514–w524 | Open the file, read both versions and keep the right one.
L059 [02:41.24–02:44.32] w525–w535 | If you are not sure which is right, do not guess.
L060 [02:44.81–02:46.86] w536–w543 | Ask the person who wrote the other change.
L061 [02:46.86–02:49.77] w544–w553 | A 30 second question is cheaper than a broken build.
   … pause 0.60s
L062 [02:50.38–02:53.66] w554–w565 | Habit 5, the one I promised, two things you must never do.
L063 [02:53.66–02:57.21] w566–w578 | First, never use Git push with the force flag on a shared branch.
L064 [02:57.21–03:00.75] w579–w589 | Force push overrides the history on the server with your version.
L065 [03:01.17–03:04.31] w590–w600 | If teammates had saved work there, it can disappear for them.
L066 [03:04.66–03:06.81] w601–w608 | Teams have lost hours of work this way.
L067 [03:06.81–03:09.72] w609–w619 | If Git rejects your push, the answer is pull, not force.
   … pause 1.17s
L068 [03:10.89–03:14.28] w620–w627 | Second, never commit passwords, keys or personal data.
L069 [03:14.28–03:18.46] w628–w643 | Once something is saved in Git history, deleting the file later does not remove it from
L070 [03:18.46–03:19.27] w644–w645 | the history.
L071 [03:19.30–03:21.65] w646–w654 | Anyone with access to the project can find it.
L072 [03:21.65–03:25.28] w655–w668 | Keep secrets out of your code and if you commit one by mistake, tell
L073 [03:25.74–03:28.44] w669–w677 | your lead immediately so⁽?⁾ the key can be changed.
   … pause 0.95s
L074 [03:29.39–03:31.61] w678–w683 | Three rules, pull instead of force.
L075 [03:31.61–03:34.85] w684–w695 | Check the file list before you add and report a mistake early.
L076 [03:34.85–03:36.99] w696–w703 | So to sum up, look with Git status.
L077 [03:36.99–03:38.34] w704–w708 | Work on your own branch.
L078 [03:38.34–03:40.24] w709–w713 | Commit small with clear messages.
L079 [03:40.24–03:43.48] w714–w724 | Pull before you push and never force push or commit secrets.
   … pause 1.20s
L080 [03:44.68–03:47.21] w725–w733 | You do not need a company project to practice.
L081 [03:47.24–03:51.68] w734–w749 | Install Git on your laptop, make a free account on a code hosting site, create a
L082 [03:51.67–03:56.78] w750–w765 | small practice project and repeat these five habits for 20 minutes a day for one week.
L083 [03:56.78–03:59.08] w766–w775 | After a week, your first push will not scare you.
   … pause 1.03s
L084 [04:00.11–04:03.75] w776–w791 | Now tell me in the comments, which of these five did you already know and which
L085 [04:03.75–04:04.58] w792–w794 | one was new?
L086 [04:04.58–04:07.72] w795–w806 | Write the number and subscribe so you don't miss the next update.

## Long silences (≥0.8s, -35dB)

- 01:57.07–01:58.16 (1.10s)
- 03:09.81–03:10.89 (1.08s)
- 03:28.47–03:29.39 (0.93s)
- 03:43.56–03:44.68 (1.11s)
- 03:59.20–04:00.11 (0.90s)
