# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.05–00:03.88] w0–w13 | Your senior says, "Check the logs and tell me what went wrong." You open
[00:03.88–00:08.05] w14–w27 | a file with 10,000 lines, crawling past, and you have no idea where to
[00:08.05–00:08.53] w28–w28 | look.
[00:08.92–00:11.91] w29–w42 | If you are a fresher in a first tech job, or about to join
[00:11.91–00:13.73] w43–w48 | one, this video is for you.
[00:13.73–00:17.07] w49–w62 | By the end, you will know three steps to find the problem in any
[00:17.07–00:21.05] w63–w75 | log file, and the one trick that saves you from reading 10,000 lines.
[00:21.48–00:22.57] w76–w80 | First, what is a log?
[00:22.57–00:25.69] w81–w91 | A log is a diary that the software writes about itself.
[00:25.74–00:29.65] w92–w105 | Every time something happens, like a user logging in, a payment starting, or a
[00:29.65–00:33.47] w106–w119 | file failing to open, the program writes one line with the time and a
[00:33.47–00:34.54] w120–w121 | short message.
[00:34.98–00:36.27] w122–w127 | Why does this matter to you?
[00:36.27–00:39.99] w128–w139 | Because when something breaks, you cannot sit inside the server and watch.
[00:39.99–00:41.43] w140–w145 | The log is the only witness.
[00:41.43–00:44.07] w146–w153 | Seniors who fix problems fast are not smarter.
[00:44.07–00:45.93] w154–w161 | They just know how to question the witness.
[00:45.93–00:46.95] w162–w166 | And here is the catch.
[00:46.95–00:49.01] w167–w174 | Most freshers start reading from the very top.
[00:49.01–00:50.99] w175–w180 | That is the slowest way possible.
[00:51.45–00:52.02] w181–w182 | Step 1.
[00:52.02–00:53.09] w183–w185 | Learn the levels.
[00:53.09–00:54.44] w186–w191 | Every log line has a level.
[00:54.44–00:57.15] w192–w198 | The common ones are info, warning, error.
[00:57.15–00:58.31] w199–w201 | And sometimes debug.
[00:58.31–01:00.16] w202–w207 | Info says this happened, or fine.
[01:00.16–01:03.08] w208–w217 | Warning says something looks odd, but the program carried on.
[01:03.08–01:04.52] w218–w221 | Error says something failed.
[01:04.52–01:08.59] w222–w234 | Debug is extra detailed that developers switch on only when hunting a problem.
[01:09.03–01:12.39] w235–w244 | So, when you open a log, do not read everything.
[01:12.39–01:14.00] w245–w250 | Search for the word "error" first.
[01:14.00–01:16.13] w251–w256 | Then, look at warnings near it.
[01:16.13–01:18.49] w257–w266 | A good habit is to also look at the time.
[01:18.53–01:21.06] w267–w273 | Ask yourself, when did the problem start?
[01:21.49–01:23.81] w274–w281 | The first error is usually the real cause.
[01:23.81–01:27.07] w282–w292 | And the errors after it are often just the damage spreading.
[01:27.51–01:28.22] w293–w294 | Step 2.
[01:28.22–01:29.79] w295–w298 | Search, do not scroll.
[01:29.79–01:31.51] w299–w303 | Your best friend is search.
[01:31.51–01:34.07] w304–w311 | Say a user complains that their order failed.
[01:34.07–01:37.48] w312–w325 | Ask for the order number or the user's name and search the log for
[01:37.48–01:38.54] w326–w328 | exactly that word.
[01:38.54–01:40.19] w329–w334 | On Linux, the command is grep.
[01:40.19–01:44.06] w335–w345 | For example, grep space, the order number space, the file name.
[01:44.10–01:46.76] w346–w354 | It shows only the lines that mention that order.
[01:46.76–01:49.10] w355–w358 | 10,000 lines become 5.
[01:49.55–01:52.40] w359–w372 | And if you want to watch a log live while you test, the command
[01:52.40–01:53.84] w373–w378 | is tail with the letter f.
[01:54.31–01:56.16] w379–w385 | It shows new lines as they arrive.
[01:56.16–01:58.88] w386–w395 | Click the button in your app and watch what appears.
[01:59.33–02:02.03] w396–w409 | If you are on Windows or the log is in a web tool, the
[02:02.03–02:03.17] w410–w412 | same idea works.
[02:03.17–02:04.28] w413–w416 | Use the search box.
[02:04.28–02:07.08] w417–w426 | Search for the one thing that links to the problem.
[02:07.52–02:08.08] w427–w428 | Step 3.
[02:08.08–02:10.44] w429–w438 | And this is the one that finds the real cause.
[02:10.44–02:11.76] w439–w442 | Read around the error.
[02:11.76–02:14.33] w443–w452 | When you find an error line, do not stop there.
[02:14.33–02:17.11] w453–w461 | Read 10 lines before it and 10 lines after.
[02:17.11–02:19.66] w462–w471 | The lines before tell you what the program was doing.
[02:19.66–02:21.75] w472–w480 | The lines after tell you what it did next.
[02:21.75–02:24.20] w481–w488 | Often, the error says only could not connect.
[02:24.20–02:29.32] w489–w502 | But two lines earlier you see, database password expired, that is the real answer.
[02:29.76–02:33.59] w503–w516 | If the error is followed by many indented lines that is called a stack
[02:33.59–02:35.20] w517–w520 | trace, it looks scary.
[02:35.24–02:36.30] w521–w524 | But read it simply.
[02:36.30–02:38.02] w525–w530 | The first line says what failed.
[02:38.02–02:41.23] w531–w541 | The lines below tell you which file and which line number.
[02:41.23–02:45.37] w542–w554 | Find the first file that belongs to your own project and start there.
[02:45.81–02:48.75] w555–w566 | Do not copy only the last line when you ask for help.
[02:48.75–02:49.93] w567–w570 | Copy the whole block.
[02:49.93–02:51.98] w571–w579 | Now the trap and it is a serious one.
[02:51.98–02:54.21] w580–w584 | Logs sometimes contain private things.
[02:54.21–02:56.70] w585–w590 | Passwords, tokens, customer names, phone numbers.
[02:56.70–03:00.27] w591–w604 | Never paste a full log into a public website, a chat tool that your
[03:00.27–03:04.19] w605–w618 | company has not approved or an AI tool just to get an answer faster.
[03:04.24–03:07.87] w619–w630 | Remove the private parts first or ask your senior what is allowed.
[03:08.32–03:11.49] w631–w644 | Also, never delete or edit a log file on a live system to make
[03:11.49–03:12.59] w645–w647 | it look cleaner.
[03:12.59–03:14.90] w648–w657 | The log may be needed later to prove what happened.
[03:14.90–03:17.82] w658–w670 | So to sum up, learn the levels and look for the first error.
[03:17.82–03:22.05] w671–w684 | Search instead of scrolling and read 10 lines around the error because the real
[03:22.05–03:23.88] w685–w690 | cause is often just beside it.
[03:24.34–03:25.64] w691–w695 | Now I want your answer.
[03:25.64–03:29.68] w696–w709 | In the comments, tell me, what is the strangest error message you have seen
[03:29.68–03:30.33] w710–w712 | in a log?
[03:30.74–03:34.02] w713–w726 | If you have not seen one yet, write the word logs and I will
[03:34.02–03:35.28] w727–w731 | know you are learning this.
[03:35.28–03:37.76] w732–w739 | Subscribe so you don't miss the next update.
