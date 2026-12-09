# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 04:11.76 · tokens: 850 · lines: 88
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.03–00:04.47] w0–w15 | Your code works, the test passes, and your senior still writes one comment on your pull
L002 [00:04.47–00:05.81] w16–w20 | request, I cannot read this.
L003 [00:05.81–00:09.29] w21–w36 | If you are a fresher about to join your first tech job, or already in your
L004 [00:09.29–00:11.15] w37–w43 | first month, this video is for you.
L005 [00:11.15–00:14.83] w44–w59 | In the next five minutes, I will give you three habits that make your code easy
L006 [00:14.83–00:18.37] w60–w73 | to read, and the one trap that makes a senior stop trusting your work.
L007 [00:18.37–00:22.60] w74–w88 | Stay till the end, because the third habit is the one most freshers get wrong.
L008 [00:23.20–00:25.19] w89–w94 | First, why this matters so much?
L009 [00:25.19–00:30.03] w95–w110 | In⁽?⁾ college, code is read by one person, the examiner, and only the output is checked.
L010 [00:30.06–00:31.62] w111–w116 | At work, it is the opposite.
L011 [00:31.62–00:34.24] w117–w127 | Your code is read many more times than it is written.
L012 [00:34.24–00:37.97] w128–w143 | By a senior, by the tester, by the person who fixes a bug in it six⁽?⁾
L013 [00:37.97–00:39.00] w144–w145 | months later.
L014 [00:39.00–00:42.42] w146–w157 | The official Python style guide says this in its very first section.
L015 [00:42.42–00:44.80] w158–w167 | Code is read much more often than it is written.
   … pause 0.72s
L016 [00:45.52–00:50.04] w168–w183 | So, when a senior says your code is hard to read, they are not being picky.
L017 [00:50.04–00:53.46] w184–w199 | They are telling you that the next person will lose time on it, and in a
L018 [00:53.46–00:56.06] w200–w208 | team, losing time is the thing that gets noticed.
L019 [00:56.06–00:58.99] w209–w220 | The good news is that you do not need years of experience.
L020 [00:59.02–01:02.40] w221–w232 | Three small habits are enough to change how your pull requests look.
   … pause 0.82s
L021 [01:03.22–01:06.46] w233–w243 | Habit number one, name things for the reader, not for yourself.
L022 [01:06.46–01:07.72] w244–w248 | Look at these two lines.
L023 [01:07.72–01:09.93] w249–w255 | One says x equals⁽?⁾ a⁽?⁾ times b.
L024 [01:09.93–01:13.57] w256–w265 | The other says total price equals unit price times quantity.
L025 [01:13.57–01:14.91] w266–w270 | Both do the same work.
L026 [01:14.91–01:17.28] w271–w280 | Only one of them can be understood in three seconds.
   … pause 0.98s
L027 [01:18.26–01:20.01] w281–w285 | Here is a simple test.
L028 [01:20.01–01:22.40] w286–w293 | Read the name aloud without seeing the code.
L029 [01:22.40–01:24.55] w294–w301 | Can a new person guess what it holds?
L030 [01:24.58–01:29.56] w302–w316 | Names like a temp, data, and final two are a red flag, three quick routes.
L031 [01:29.56–01:32.18] w317–w324 | Use full words, not short forms you invented.
L032 [01:32.18–01:36.58] w325–w340 | Name a variable for what it holds, and name a function for what it does, like
L033 [01:36.58–01:39.98] w341–w351 | calculate total price, and keep one style in the whole file.
L034 [01:39.98–01:45.78] w352–w367 | The Python style guide, for example, asked⁽?⁾ for lowercase words separated by underscores for function and
L035 [01:45.78–01:46.82] w368–w369 | variable names.
L036 [01:46.82–01:50.72] w370–w381 | Whatever language your team uses, copy the style already in the project.
   … pause 0.67s
L037 [01:51.39–01:54.88] w382–w390 | Habit number two, break big code into small pieces.
L038 [01:54.88–02:00.43] w391–w406 | Many freshers write one function that reads the file, cleans the data, calculates the result, and
L039 [02:00.41–02:02.08] w407–w412 | prints it all in 60 lines.
L040 [02:02.08–02:02.88] w413–w414 | It works.
L041 [02:02.88–02:05.84] w415–w423 | But when something breaks, nobody knows where to look.
L042 [02:05.84–02:08.00] w424–w429 | Instead, give every function one job.
L043 [02:08.00–02:11.68] w430–w444 | If you need the word and in the function name, it probably has two jobs.
L044 [02:11.68–02:12.40] w445–w447 | So split it.
   … pause 1.20s
L045 [02:13.60–02:14.77] w448–w451 | Keep lines short too.
L046 [02:15.20–02:18.47] w452–w460 | The Python standard library limits lines to 79 characters.
L047 [02:18.90–02:21.85] w461–w469 | So that code fits on screen without scrolling sideways.
L048 [02:22.40–02:24.09] w470–w476 | Your team may use a different limit.
   … pause 0.64s
L049 [02:24.73–02:25.97] w477–w481 | So check the project settings.
L050 [02:26.45–02:27.85] w482–w487 | But the idea is the same.
L051 [02:28.23–02:30.40] w488–w496 | If a line makes the reader scroll, break it.
   … pause 1.10s
L052 [02:31.50–02:32.60] w497–w501 | And here is the catch.
L053 [02:32.60–02:34.19] w502–w506 | Do not over split either.
L054 [02:34.19–02:38.26] w507–w522 | 10 tiny functions that each call the next are as hard to read as one giant
L055 [02:38.26–02:38.70] w523–w523 | one.
L056 [02:38.70–02:41.24] w524–w533 | Aim for pieces that you can explain in one sentence.
L057 [02:41.24–02:44.16] w534–w543 | Now habit number three, the one most freshers get wrong.
L058 [02:44.16–02:44.64] w544–w544 | Comments.
   … pause 0.76s
L059 [02:45.40–02:49.49] w545–w559 | Many freshers comment every line, add one to total, open the file, close the file.
L060 [02:49.49–02:54.25] w560–w575 | The code already says that comments like these are noise and the reader starts ignoring all
L061 [02:54.25–02:55.76] w576–w580 | comments, even the useful ones.
L062 [02:55.76–03:00.28] w581–w596 | A good comment explains why, why this strange check is here, why the number is 30
L063 [03:00.28–03:01.32] w597–w599 | and not 29.
L064 [03:01.32–03:05.05] w600–w615 | What the business rule is, the code can show what happens, but only you can tell
L065 [03:05.05–03:05.68] w616–w617 | the reason.
   … pause 0.78s
L066 [03:06.46–03:07.92] w618–w622 | And here is the trap.
L067 [03:08.29–03:13.65] w623–w638 | The Python style guide warns that comments that contradict the code are worse than no comments.
L068 [03:13.67–03:16.95] w639–w650 | If you change the code, change the comment in the same commit.
L069 [03:16.95–03:21.28] w651–w666 | An old comment that lies will mislead the next person and that person might be you.
   … pause 0.89s
L070 [03:22.17–03:23.51] w667–w673 | So what do you do this week?
L071 [03:23.51–03:27.70] w674–w689 | Take one program you wrote in college or your last pull request and do a 10-minute
L072 [03:27.70–03:28.17] w690–w690 | cleanup.
L073 [03:28.17–03:29.67] w691–w694 | Rename three unclear names.
L074 [03:29.67–03:31.01] w695–w698 | Split one long function.
L075 [03:31.01–03:35.04] w699–w713 | Delete every comment that only repeats the code and add one that explains a why.
   … pause 0.74s
L076 [03:35.78–03:39.66] w714–w729 | Then before you ask for a review, read your own code once as if a stranger
L077 [03:39.66–03:40.22] w730–w731 | wrote it.
L078 [03:40.22–03:43.07] w732–w741 | If you stumble anywhere, the reviewer will stumble there too.
L079 [03:43.10–03:46.96] w742–w757 | And one more thing, when a senior comments on your style, do not argue and do
L080 [03:46.96–03:47.74] w758–w760 | not feel bad.
L081 [03:47.74–03:49.88] w761–w770 | Fix it and note the rule in a small file.
L082 [03:49.88–03:53.52] w771–w784 | Freshers who make the same style comment twice are the ones remembered for it.
   … pause 1.41s
L083 [03:54.93–03:57.31] w785–w792 | To sum up, name things for the reader.
L084 [03:57.31–04:00.82] w793–w804 | Keep each function to one job and write comments that explain why.
L085 [04:01.17–04:04.65] w805–w820 | Now tell me guys, what is the one thing a senior or teacher told you about
L086 [04:04.65–04:06.31] w821–w826 | your code that you still forget?
L087 [04:06.31–04:08.20] w827–w834 | Comment it below and I will read them.
L088 [04:08.20–04:11.60] w835–w849 | If this helped, like the video and subscribe so you don't miss the next update.

## Long silences (≥0.8s, -35dB)

- 01:17.39–01:18.26 (0.87s)
- 02:12.45–02:13.60 (1.16s)
- 02:30.51–02:31.50 (0.99s)
- 03:53.57–03:54.93 (1.35s)
