# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 03:41.50 · tokens: 740 · lines: 88
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.05–00:03.05] w0–w11 | Your senior says, "Check the logs and tell me what went wrong."
   … pause 0.89s
L002 [00:03.94–00:08.49] w12–w27 | You open a file with 10,000 lines, crawling past, and you have no idea where to
L003 [00:08.49–00:08.96] w28–w28 | look.
L004 [00:09.35–00:13.11] w29–w44 | If you are a fresher in a first tech⁽?⁾ job, or about to join one, this
L005 [00:13.11–00:14.17] w45–w48 | video is for you.
L006 [00:14.17–00:18.06] w49–w64 | By the end, you will know three steps to find the problem in any log file,
L007 [00:18.06–00:21.48] w65–w75 | and the one trick that saves you from reading 10,000 lines.
L008 [00:22.08–00:23.17] w76–w80 | First, what is a log?
L009 [00:23.17–00:26.29] w81–w91 | A log is a diary that the software writes about itself.
L010 [00:26.34–00:30.84] w92–w107 | Every time something happens, like a user logging in, a payment starting, or a file failing
L011 [00:30.84–00:35.14] w108–w121 | to open, the program writes one line with the time and a short message.
   … pause 0.61s
L012 [00:35.75–00:37.04] w122–w127 | Why does this matter to you?
L013 [00:37.04–00:40.75] w128–w139 | Because when something breaks, you cannot sit inside the server and watch.
L014 [00:40.75–00:42.20] w140–w145 | The log is the only witness.
L015 [00:42.20–00:44.83] w146–w153 | Seniors who fix problems fast are not smarter.
L016 [00:44.83–00:46.70] w154–w161 | They just know how to question the witness.
L017 [00:46.70–00:47.72] w162–w166 | And here is the catch.
L018 [00:47.72–00:49.78] w167–w174 | Most freshers start reading from the very top.
L019 [00:49.78–00:51.76] w175–w180 | That is the slowest way possible.
   … pause 0.66s
L020 [00:52.42–00:52.98] w181–w182 | Step 1.
L021 [00:52.98–00:54.06] w183–w185 | Learn the levels.
L022 [00:54.06–00:55.40] w186–w191 | Every log line has a level.
L023 [00:55.40–00:58.12] w192–w198 | The common ones are info, warning, error.
L024 [00:58.12–00:59.28] w199–w201 | And sometimes debug.
L025 [00:59.28–01:01.12] w202–w207 | Info says this happened, or fine.
L026 [01:01.12–01:04.05] w208–w217 | Warning says something looks odd, but the program carried on.
L027 [01:04.05–01:05.48] w218–w221 | Error says something failed.
L028 [01:05.48–01:09.55] w222–w234 | Debug is extra detailed that developers switch on only when hunting a problem.
   … pause 0.61s
L029 [01:10.16–01:13.52] w235–w244 | So, when you open a log, do not read everything.
L030 [01:13.52–01:15.14] w245–w250 | Search for the word "error" first.
L031 [01:15.14–01:17.26] w251–w256 | Then, look at warnings near it.
L032 [01:17.26–01:19.62] w257–w266 | A good habit is to also look at the time.
L033 [01:19.66–01:22.20] w267–w273 | Ask yourself, when did the problem start?
L034 [01:22.62–01:24.94] w274–w281 | The first error is usually the real cause.
L035 [01:24.94–01:28.20] w282–w292 | And the errors after it are often just the damage spreading.
   … pause 0.68s
L036 [01:28.88–01:29.58] w293–w294 | Step 2.
L037 [01:29.58–01:31.16] w295–w298 | Search, do not scroll.
L038 [01:31.16–01:32.87] w299–w303 | Your best friend is search.
L039 [01:32.87–01:35.44] w304–w311 | Say a user complains that their order failed.
L040 [01:35.44–01:39.60] w312–w327 | Ask for the order number or the user's name and⁽?⁾ search the log for exactly that
L041 [01:39.60–01:39.91] w328–w328 | word.
L042 [01:39.91–01:41.56] w329–w334 | On Linux, the command is grep.
L043 [01:41.56–01:45.43] w335–w345 | For example, grep space, the order number space, the file name.
L044 [01:45.47–01:48.13] w346–w354 | It shows only the lines that mention that order.
L045 [01:48.13–01:50.47] w355–w358 | 10,000 lines become 5.
   … pause 1.09s
L046 [01:51.55–01:54.92] w359–w374 | And if you want to watch a log live while you test, the command is tail⁽?⁾
L047 [01:54.92–01:55.84] w375–w378 | with the letter f.
   … pause 0.70s
L048 [01:56.54–01:58.39] w379–w385 | It shows new lines as they arrive.
L049 [01:58.39–02:01.11] w386–w395 | Click the button in your app and watch what appears.
L050 [02:01.70–02:05.24] w396–w411 | If you are on Windows or the log is in a web tool, the same idea
L051 [02:05.24–02:05.54] w412–w412 | works.
L052 [02:05.54–02:06.65] w413–w416 | Use the search box.
L053 [02:06.65–02:09.44] w417–w426 | Search for the one thing that links to the problem.
   … pause 0.71s
L054 [02:10.15–02:10.71] w427–w428 | Step 3.
L055 [02:10.71–02:13.07] w429–w438 | And this is the one that finds the real cause.
L056 [02:13.07–02:14.39] w439–w442 | Read around the error.
L057 [02:14.39–02:16.96] w443–w452 | When you find an error line, do not stop there.
L058 [02:16.96–02:19.75] w453–w461 | Read 10 lines before it and 10 lines after.
L059 [02:19.75–02:22.29] w462–w471 | The lines before tell you what the program was doing.
L060 [02:22.29–02:24.39] w472–w480 | The lines after tell you what it did next.
L061 [02:24.39–02:26.84] w481–w488 | Often, the error says only could not connect.
L062 [02:26.84–02:31.95] w489–w502 | But two lines earlier you see, database password expired, that is the real answer.
   … pause 0.75s
L063 [02:32.70–02:37.22] w503–w518 | If the error is followed by many indented lines that⁽?⁾ is called a stack trace, it
L064 [02:37.22–02:38.13] w519–w520 | looks scary.
L065 [02:38.17–02:39.23] w521–w524 | But read it simply.
L066 [02:39.23–02:40.96] w525–w530 | The first line says what failed.
L067 [02:40.96–02:44.16] w531–w541 | The lines below tell you which file and which line number.
L068 [02:44.16–02:48.30] w542–w554 | Find the first file that belongs to your own project and start there.
   … pause 0.71s
L069 [02:49.01–02:51.95] w555–w566 | Do not copy only the last line when you ask for help.
L070 [02:51.95–02:53.13] w567–w570 | Copy the whole block.
L071 [02:53.13–02:55.18] w571–w579 | Now the trap and it is a serious one.
L072 [02:55.18–02:57.41] w580–w584 | Logs sometimes contain private things.
L073 [02:57.41–02:59.90] w585–w590 | Passwords, tokens, customer names, phone numbers.
L074 [02:59.90–03:04.20] w591–w606 | Never paste a full log into a public website, a chat tool that your company has
L075 [03:04.20–03:07.39] w607–w618 | not approved or an AI tool just⁽?⁾ to get an answer faster.
L076 [03:07.44–03:11.07] w619–w630 | Remove the private parts first or ask your senior what is allowed.
   … pause 0.69s
L077 [03:11.76–03:15.50] w631–w646 | Also, never delete or edit a log file on a live system to make it look
L078 [03:15.50–03:16.03] w647–w647 | cleaner.
L079 [03:16.03–03:18.33] w648–w657 | The log may be needed later to prove what happened.
L080 [03:18.33–03:21.25] w658–w670 | So to sum up, learn the levels and look for the first error.
L081 [03:21.25–03:25.95] w671–w686 | Search instead of scrolling and read 10 lines around the error because the real cause is
L082 [03:25.95–03:27.31] w687–w690 | often just beside it.
   … pause 0.73s
L083 [03:28.04–03:29.34] w691–w695 | Now I want your answer.
L084 [03:29.34–03:33.60] w696–w711 | In the comments, tell me, what is the strangest error message you have seen in a
L085 [03:33.60–03:34.03] w712–w712 | log?
L086 [03:34.44–03:37.91] w713–w728 | If you have not seen one yet, write the word logs and I will know you
L087 [03:37.91–03:38.99] w729–w731 | are learning this.
L088 [03:38.99–03:41.46] w732–w739 | Subscribe so you don't miss the next update.

## Long silences (≥0.8s, -35dB)

- 00:03.05–00:03.94 (0.89s)
- 01:50.47–01:51.55 (1.09s)
