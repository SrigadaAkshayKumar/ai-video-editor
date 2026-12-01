# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 03:18.68 · tokens: 574 · lines: 65
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.03–00:18.91] w0–w4 | First, why does this happen?
   … pause 2.15s
L002 [00:21.06–00:23.57] w5–w12 | A⁽?⁾ developer cannot fix what they cannot see.
L003 [00:23.57–00:27.39] w13–w26 | When you write only login not working, they have to ask you 10⁽?⁾ questions.
L004 [00:27.39–00:28.09] w27–w28 | Which page?
L005 [00:28.09–00:28.93] w29–w30 | Which user?
L006 [00:29.29–00:30.12] w31–w34 | What did you click?
L007 [00:30.12–00:30.90] w35–w38 | What did you see?
L008 [00:30.90–00:35.26] w39–w54 | Every question is a delay, and a busy developer will open the clear reports first and
L009 [00:35.26–00:37.56] w55–w60 | leave the confusing ones for later.
   … pause 1.03s
L010 [00:38.58–00:41.72] w61–w70 | So, a good bug report is not about sounding smart.
L011 [00:41.72–00:44.20] w71–w78 | It is about saving the other person's time.
L012 [00:44.20–00:47.27] w79–w87 | Do that and⁽?⁾ seniors start trusting you very quickly.
L013 [00:47.27–00:49.02] w88–w92 | Part one, a clear title.
L014 [00:49.02–00:51.23] w93–w100 | Say what broke and where in one line.
L015 [00:51.23–00:56.92] w101–w116 | Not login, not working, but login button does nothing after entering a correct password on the
L016 [00:56.92–00:57.87] w117–w118 | sign-in page.
   … pause 0.82s
L017 [00:58.69–01:00.07] w119–w122 | Part two, the steps.
L018 [01:00.07–01:04.05] w123–w133 | Write the exact steps, number, so anyone can repeat the problem.
L019 [01:04.05–01:06.12] w134–w139 | Step one, open the sign-in page.
L020 [01:06.12–01:08.76] w140–w147 | Step two, enter a valid username and password.
L021 [01:08.76–01:10.10] w148–w151 | Step three, click login.
L022 [01:10.10–01:12.80] w152–w162 | Now the developer can see the bug on their own screen.
   … pause 1.40s
L023 [01:14.20–01:15.15] w163–w166 | Here is the test.
L024 [01:15.15–01:19.45] w167–w182 | If a stranger can follow your steps and see the same bug, your steps are good.
L025 [01:19.90–01:22.19] w183–w190 | Part three is the one most fresher skip.
L026 [01:22.19–01:25.61] w191–w200 | Write what you expected⁽?⁾ to happen and what actually happened.
L027 [01:25.61–01:28.61] w201–w209 | For example, expected the home⁽?⁾ page opens after logging.
L028 [01:28.61–01:31.85] w210–w220 | Actual, the page stays on the sign-in screen with no message.
   … pause 0.80s
L029 [01:32.65–01:33.80] w221–w224 | Why does this matter?
L030 [01:33.80–01:37.87] w225–w240 | Because sometimes the software is doing exactly what it was built to do and the real
L031 [01:37.87–01:39.63] w241–w244 | problem is a misunderstanding.
L032 [01:39.63–01:44.67] w245–w260 | When you write expected and actual side-by-side, the team can see in 10 seconds whether it
L033 [01:44.67–01:46.40] w261–w267 | is a bug or a missing requirement.
   … pause 0.64s
L034 [01:47.03–01:51.76] w268–w283 | That one small habit makes you look like someone who thinks, not someone who only complains.
L035 [01:51.76–01:52.82] w284–w286 | Part four, proof.
L036 [01:52.82–01:56.28] w287–w297 | Attach a screenshot, a short screen recording, or the error text.
L037 [01:56.28–01:59.91] w298–w313 | If there is an error message, copy it exactly as you saw in the earlier video
L038 [01:59.91–02:00.89] w314–w316 | about reading errors,
L039 [02:01.41–02:01.54] w317–w319 | then add the
   … pause 0.67s
L040 [02:02.21–02:03.81] w320–w325 | basics of where you saw it.
L041 [02:03.81–02:07.83] w326–w339 | The browser or device, the version of the app, and the time it happened.
L042 [02:08.34–02:11.66] w340–w351 | Developers use the time to find the matching lines in the logs.
L043 [02:11.66–02:12.43] w352–w353 | One warning.
   … pause 0.64s
L044 [02:13.07–02:18.02] w354–w369 | Before you attach anything, check that it does not show passwords, personal data, or client information.
L045 [02:18.02–02:18.84] w370–w372 | Blur it first.
L046 [02:19.25–02:23.28] w373–w388 | Sharing private data in a ticket is a mistake that can get you in trouble, even
L047 [02:23.28–02:25.36] w389–w395 | if the bug report itself was perfect.
   … pause 1.09s
L048 [02:26.45–02:29.80] w396–w404 | Before you send the report, do three quick checks.
L049 [02:29.80–02:31.34] w405–w409 | One, search the ticket list.
L050 [02:31.34–02:35.69] w410–w423 | Someone may have reported the same bug already and a duplicate wastes everyone's time.
L051 [02:35.69–02:37.60] w424–w430 | If it exists, add your steps there.
L052 [02:37.60–02:41.28] w431–w445 | Two, try the steps once more yourself to be sure you can repeat the bug.
   … pause 0.64s
L053 [02:41.92–02:44.09] w446–w452 | Three, send it to the right place.
L054 [02:44.09–02:48.03] w453–w468 | Your team may use a ticket tool or a chat channel, so ask your buddy or
L055 [02:48.03–02:51.04] w469–w478 | lead once where bugs go and follow that every time.
L056 [02:51.04–02:52.90] w479–w485 | And keep your tone calm and factual.
L057 [02:52.90–02:55.45] w486–w493 | Write what happened, not who is to blame.
L058 [02:56.02–03:01.28] w494–w509 | So to sum up, a good bug report has four parts, a clear title, numbered steps,
L059 [03:01.28–03:03.25] w510–w514 | expected against actual and proof.
L060 [03:03.25–03:07.45] w515–w528 | Write it so a stranger can repeat it and developers will fix yours first.
L061 [03:07.45–03:08.71] w529–w534 | Now tell me in the comments.
L062 [03:08.71–03:12.61] w535–w550 | What is the strangest bug you have ever found in a college project or an app?
L063 [03:12.61–03:13.77] w551–w555 | Write it in one line.
L064 [03:13.77–03:18.01] w556–w571 | If this helped, subscribe so you don't miss the next update on getting through your first
L065 [03:18.01–03:18.48] w572–w573 | tech job.

## Long silences (≥0.8s, -35dB)

- 00:37.56–00:38.58 (1.03s)
- 00:57.87–00:58.69 (0.82s)
- 01:13.02–01:14.18 (1.16s)
- 01:31.85–01:32.65 (0.80s)
- 02:25.48–02:26.45 (0.97s)
