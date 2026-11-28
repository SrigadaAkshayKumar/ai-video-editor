# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.03–00:03.98] w0–w13 | Your first week on a software project, your lead says, "Pull the latest code,
[00:03.98–00:07.45] w14–w27 | make a branch, and push your change," and you realize you have only ever
[00:07.45–00:09.71] w28–w34 | copied project folders into a pen drive.
[00:09.71–00:13.24] w35–w48 | This video is for every fresher who has joined or will join a tech
[00:13.24–00:13.99] w49–w49 | company.
[00:13.99–00:17.46] w50–w63 | By the end, you'll know five Git habits that cover most of what you
[00:17.46–00:20.80] w64–w77 | do in the first month, and the fifth one protects you from the mistake
[00:20.80–00:22.26] w78–w82 | that every teammate can see.
[00:22.74–00:23.42] w83–w84 | Habit 1.
[00:23.83–00:24.73] w85–w88 | Look before you act.
[00:25.20–00:27.43] w89–w95 | Git keeps the history of a project.
[00:27.46–00:31.66] w96–w108 | So many people can work on the same code without overwriting each other.
[00:31.66–00:35.33] w109–w120 | You first copy the project to your laptop with the clone command.
[00:35.33–00:37.25] w121–w127 | That gives you your own full copy.
[00:37.68–00:40.38] w128–w134 | Then, before anything else, run Git status.
[00:40.38–00:44.08] w135–w148 | It tells you which branch you are on, which files you changed, and what
[00:44.08–00:45.31] w149–w153 | is ready to be saved.
[00:45.31–00:47.69] w154–w162 | Two seconds, and you know exactly where you stand.
[00:47.69–00:48.73] w163–w166 | Make it a habit.
[00:48.73–00:52.15] w167–w177 | Run Git status before you start, and again, before every save.
[00:52.15–00:56.04] w178–w189 | Most beginner confusion in Git disappears when you read what status says.
[00:56.49–00:57.18] w190–w191 | Habit 2.
[00:57.18–00:59.48] w192–w198 | Never work directly on the main branch.
[00:59.48–01:01.31] w199–w204 | A branch is your private lane.
[01:01.31–01:04.25] w205–w215 | Main is the shared line that the whole team builds from.
[01:04.25–01:07.67] w216–w229 | When your lead gives you a task, first create a new branch for it
[01:07.67–01:10.53] w230–w242 | with a clear name like the task number and two or three words.
[01:10.53–01:13.87] w243–w256 | The command is git switch with the flag C and then the branch name.
[01:14.32–01:15.35] w257–w260 | Why does this matter?
[01:15.35–01:18.28] w261–w270 | If your change is wrong, only your lane is affected.
[01:18.28–01:22.70] w271–w284 | Main stays safe, and a senior can review your work before it joins everyone
[01:22.70–01:23.12] w285–w285 | else's.
[01:23.12–01:24.31] w286–w290 | And here is the catch.
[01:24.34–01:28.04] w291–w304 | Many freshers start typing on main because it is the branch they land on
[01:28.04–01:28.82] w305–w306 | after clone.
[01:28.82–01:31.12] w307–w314 | Check the branch name in Git status first.
[01:31.57–01:32.45] w315–w316 | Habit 3.
[01:32.45–01:35.57] w317–w325 | Save your work in small commits with clear messages.
[01:35.57–01:37.41] w326–w331 | Saving in Git has two steps.
[01:37.85–01:41.02] w332–w343 | First, Git add 2g's which change files going to the next save.
[01:41.02–01:43.23] w344–w351 | Then Git commit saves them with a message.
[01:43.72–01:45.90] w352–w359 | The message is the part freshers get wrong.
[01:46.31–01:49.97] w360–w370 | A message like changes or final fix tells your team nothing.
[01:49.97–01:52.39] w371–w380 | Write what you did and why in one short line.
[01:52.42–01:55.12] w381–w390 | For example, add email check to the sign up form.
[01:55.56–01:57.38] w391–w396 | Keep each commit to one idea.
[01:57.83–01:59.73] w397–w402 | Small commits are easy to review.
[02:00.15–02:03.43] w403–w414 | And if one is wrong, your lead can undo just that one.
[02:03.89–02:05.05] w415–w418 | And one more rule.
[02:05.05–02:07.53] w419–w427 | Before you add, look at the list of files.
[02:08.03–02:10.24] w428–w436 | Do not add files you never meant to change.
[02:10.69–02:11.41] w437–w438 | Habit 4.
[02:11.41–02:13.56] w439–w446 | Pull before you push while you were working.
[02:13.56–02:15.87] w447–w452 | Your teammates were also saving changes.
[02:15.87–02:18.81] w453–w461 | Git pull brings their latest work onto your laptop.
[02:18.84–02:22.80] w462–w475 | Git push sends your commits to the shared server so others can see them.
[02:22.80–02:27.02] w476–w489 | If you push without pulling first, Git may refuse, saying your copy is behind.
[02:27.02–02:27.90] w490–w492 | Do not panic.
[02:27.90–02:30.29] w493–w501 | Run Git pull and Git joins the two histories.
[02:30.74–02:34.51] w502–w513 | Sometimes two people change the same line and Git shows a conflict.
[02:34.51–02:37.81] w514–w524 | Open the file, read both versions and keep the right one.
[02:37.81–02:40.89] w525–w535 | If you are not sure which is right, do not guess.
[02:41.37–02:43.43] w536–w543 | Ask the person who wrote the other change.
[02:43.43–02:46.34] w544–w553 | A 30 second question is cheaper than a broken build.
[02:46.78–02:50.06] w554–w565 | Habit 5, the one I promised, two things you must never do.
[02:50.06–02:53.61] w566–w578 | First, never use Git push with the force flag on a shared branch.
[02:53.61–02:57.15] w579–w589 | Force push overrides the history on the server with your version.
[02:57.57–03:00.71] w590–w600 | If teammates had saved work there, it can disappear for them.
[03:01.06–03:03.21] w601–w608 | Teams have lost hours of work this way.
[03:03.21–03:06.12] w609–w619 | If Git rejects your push, the answer is pull, not force.
[03:06.56–03:09.94] w620–w627 | Second, never commit passwords, keys or personal data.
[03:09.94–03:13.86] w628–w641 | Once something is saved in Git history, deleting the file later does not remove
[03:13.86–03:14.94] w642–w645 | it from the history.
[03:14.97–03:17.32] w646–w654 | Anyone with access to the project can find it.
[03:17.32–03:20.95] w655–w668 | Keep secrets out of your code and if you commit one by mistake, tell
[03:21.41–03:24.11] w669–w677 | your lead immediately so the key can be changed.
[03:24.56–03:26.78] w678–w683 | Three rules, pull instead of force.
[03:26.78–03:30.02] w684–w695 | Check the file list before you add and report a mistake early.
[03:30.02–03:32.16] w696–w703 | So to sum up, look with Git status.
[03:32.16–03:33.50] w704–w708 | Work on your own branch.
[03:33.50–03:35.40] w709–w713 | Commit small with clear messages.
[03:35.40–03:38.65] w714–w724 | Pull before you push and never force push or commit secrets.
[03:39.08–03:41.61] w725–w733 | You do not need a company project to practice.
[03:41.64–03:45.57] w734–w747 | Install Git on your laptop, make a free account on a code hosting site,
[03:45.57–03:50.14] w748–w761 | create a small practice project and repeat these five habits for 20 minutes a
[03:50.14–03:51.19] w762–w765 | day for one week.
[03:51.19–03:53.48] w766–w775 | After a week, your first push will not scare you.
[03:53.94–03:57.16] w776–w789 | Now tell me in the comments, which of these five did you already know
[03:57.16–03:58.41] w790–w794 | and which one was new?
[03:58.41–04:01.55] w795–w806 | Write the number and subscribe so you don't miss the next update.
