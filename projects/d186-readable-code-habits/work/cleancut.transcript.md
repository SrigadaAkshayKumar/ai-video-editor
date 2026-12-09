# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.03–00:04.16] w0–w13 | Your code works, the test passes, and your senior still writes one comment on
[00:04.16–00:05.81] w14–w20 | your pull request, I cannot read this.
[00:05.81–00:08.99] w21–w34 | If you are a fresher about to join your first tech job, or already
[00:08.99–00:11.15] w35–w43 | in your first month, this video is for you.
[00:11.15–00:14.36] w44–w57 | In the next five minutes, I will give you three habits that make your
[00:14.36–00:17.69] w58–w71 | code easy to read, and the one trap that makes a senior stop trusting
[00:17.69–00:18.37] w72–w73 | your work.
[00:18.37–00:22.02] w74–w87 | Stay till the end, because the third habit is the one most freshers get
[00:22.02–00:22.61] w88–w88 | wrong.
[00:23.07–00:25.05] w89–w94 | First, why this matters so much?
[00:25.05–00:29.23] w95–w108 | In college, code is read by one person, the examiner, and only the output
[00:29.23–00:29.90] w109–w110 | is checked.
[00:29.93–00:31.48] w111–w116 | At work, it is the opposite.
[00:31.48–00:34.10] w117–w127 | Your code is read many more times than it is written.
[00:34.10–00:37.60] w128–w141 | By a senior, by the tester, by the person who fixes a bug in
[00:37.60–00:38.87] w142–w145 | it six months later.
[00:38.87–00:42.28] w146–w157 | The official Python style guide says this in its very first section.
[00:42.28–00:44.67] w158–w167 | Code is read much more often than it is written.
[00:45.12–00:48.86] w168–w181 | So, when a senior says your code is hard to read, they are not
[00:48.86–00:49.64] w182–w183 | being picky.
[00:49.64–00:52.90] w184–w197 | They are telling you that the next person will lose time on it, and
[00:52.90–00:55.66] w198–w208 | in a team, losing time is the thing that gets noticed.
[00:55.66–00:58.59] w209–w220 | The good news is that you do not need years of experience.
[00:58.62–01:02.00] w221–w232 | Three small habits are enough to change how your pull requests look.
[01:02.45–01:05.69] w233–w243 | Habit number one, name things for the reader, not for yourself.
[01:05.69–01:06.96] w244–w248 | Look at these two lines.
[01:06.96–01:09.17] w249–w255 | One says x equals a times b.
[01:09.17–01:12.80] w256–w265 | The other says total price equals unit price times quantity.
[01:12.80–01:14.14] w266–w270 | Both do the same work.
[01:14.14–01:16.51] w271–w280 | Only one of them can be understood in three seconds.
[01:16.96–01:18.71] w281–w285 | Here is a simple test.
[01:18.71–01:21.10] w286–w293 | Read the name aloud without seeing the code.
[01:21.10–01:23.25] w294–w301 | Can a new person guess what it holds?
[01:23.28–01:27.49] w302–w315 | Names like a temp, data, and final two are a red flag, three quick
[01:27.49–01:28.26] w316–w316 | routes.
[01:28.26–01:30.88] w317–w324 | Use full words, not short forms you invented.
[01:30.88–01:34.71] w325–w338 | Name a variable for what it holds, and name a function for what it
[01:34.71–01:38.68] w339–w351 | does, like calculate total price, and keep one style in the whole file.
[01:38.68–01:43.80] w352–w365 | The Python style guide, for example, asked for lowercase words separated by underscores for
[01:43.80–01:45.52] w366–w369 | function and variable names.
[01:45.52–01:49.42] w370–w381 | Whatever language your team uses, copy the style already in the project.
[01:49.86–01:53.35] w382–w390 | Habit number two, break big code into small pieces.
[01:53.35–01:58.33] w391–w404 | Many freshers write one function that reads the file, cleans the data, calculates the
[01:58.33–02:00.55] w405–w412 | result, and prints it all in 60 lines.
[02:00.55–02:01.35] w413–w414 | It works.
[02:01.35–02:04.31] w415–w423 | But when something breaks, nobody knows where to look.
[02:04.31–02:06.47] w424–w429 | Instead, give every function one job.
[02:06.47–02:09.66] w430–w443 | If you need the word and in the function name, it probably has two
[02:09.66–02:10.15] w444–w444 | jobs.
[02:10.15–02:10.87] w445–w447 | So split it.
[02:11.34–02:12.50] w448–w451 | Keep lines short too.
[02:12.93–02:16.20] w452–w460 | The Python standard library limits lines to 79 characters.
[02:16.63–02:19.58] w461–w469 | So that code fits on screen without scrolling sideways.
[02:20.03–02:21.72] w470–w476 | Your team may use a different limit.
[02:22.17–02:23.41] w477–w481 | So check the project settings.
[02:23.89–02:25.28] w482–w487 | But the idea is the same.
[02:25.66–02:27.83] w488–w496 | If a line makes the reader scroll, break it.
[02:28.30–02:29.41] w497–w501 | And here is the catch.
[02:29.41–02:30.99] w502–w506 | Do not over split either.
[02:30.99–02:34.47] w507–w520 | 10 tiny functions that each call the next are as hard to read as
[02:34.47–02:35.50] w521–w523 | one giant one.
[02:35.50–02:38.04] w524–w533 | Aim for pieces that you can explain in one sentence.
[02:38.04–02:40.97] w534–w543 | Now habit number three, the one most freshers get wrong.
[02:40.97–02:41.44] w544–w544 | Comments.
[02:41.90–02:45.75] w545–w558 | Many freshers comment every line, add one to total, open the file, close the
[02:45.75–02:45.99] w559–w559 | file.
[02:45.99–02:50.12] w560–w573 | The code already says that comments like these are noise and the reader starts
[02:50.12–02:52.26] w574–w580 | ignoring all comments, even the useful ones.
[02:52.26–02:56.23] w581–w594 | A good comment explains why, why this strange check is here, why the number
[02:56.23–02:57.82] w595–w599 | is 30 and not 29.
[02:57.82–03:01.17] w600–w613 | What the business rule is, the code can show what happens, but only you
[03:01.17–03:02.18] w614–w617 | can tell the reason.
[03:02.62–03:04.08] w618–w622 | And here is the trap.
[03:04.46–03:08.95] w623–w636 | The Python style guide warns that comments that contradict the code are worse than
[03:08.95–03:09.81] w637–w638 | no comments.
[03:09.84–03:13.12] w639–w650 | If you change the code, change the comment in the same commit.
[03:13.12–03:17.01] w651–w664 | An old comment that lies will mislead the next person and that person might
[03:17.01–03:17.45] w665–w666 | be you.
[03:17.91–03:19.25] w667–w673 | So what do you do this week?
[03:19.25–03:22.88] w674–w687 | Take one program you wrote in college or your last pull request and do
[03:22.88–03:23.91] w688–w690 | a 10-minute cleanup.
[03:23.91–03:25.41] w691–w694 | Rename three unclear names.
[03:25.41–03:26.75] w695–w698 | Split one long function.
[03:26.75–03:30.41] w699–w712 | Delete every comment that only repeats the code and add one that explains a
[03:30.41–03:30.77] w713–w713 | why.
[03:31.22–03:34.42] w714–w727 | Then before you ask for a review, read your own code once as if
[03:34.42–03:35.65] w728–w731 | a stranger wrote it.
[03:35.65–03:38.50] w732–w741 | If you stumble anywhere, the reviewer will stumble there too.
[03:38.53–03:42.14] w742–w755 | And one more thing, when a senior comments on your style, do not argue
[03:42.14–03:43.17] w756–w760 | and do not feel bad.
[03:43.17–03:45.31] w761–w770 | Fix it and note the rule in a small file.
[03:45.31–03:48.95] w771–w784 | Freshers who make the same style comment twice are the ones remembered for it.
[03:49.39–03:51.78] w785–w792 | To sum up, name things for the reader.
[03:51.78–03:55.28] w793–w804 | Keep each function to one job and write comments that explain why.
[03:55.64–03:58.72] w805–w818 | Now tell me guys, what is the one thing a senior or teacher told
[03:58.72–04:00.77] w819–w826 | you about your code that you still forget?
[04:00.77–04:02.67] w827–w834 | Comment it below and I will read them.
[04:02.67–04:05.64] w835–w848 | If this helped, like the video and subscribe so you don't miss the next
[04:05.64–04:06.07] w849–w849 | update.
