# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 03:47.72 · tokens: 795 · lines: 94
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.04–00:04.32] w0–w15 | Your senior just tagged you as a reviewer on a pull request, and your first thought
L002 [00:04.32–00:08.69] w16–w31 | is, "Who am I to review a senior's code?" This video is for freshers in their
L003 [00:08.69–00:09.72] w32–w34 | first tech job.
L004 [00:09.72–00:13.92] w35–w50 | By the end, you will know three simple steps to review a pull request without fear,
L005 [00:13.92–00:16.37] w51–w59 | and the one comment that makes seniors trust you.
L006 [00:16.37–00:20.19] w60–w73 | Stay till the end, because the third step is the one most⁽?⁾ fresher skip.
   … pause 0.77s
L007 [00:20.96–00:24.24] w74–w84 | First, why would a senior ask a fresher to review code?
L008 [00:24.24–00:25.90] w85–w89 | There are three common reasons.
L009 [00:25.93–00:30.00] w90–w104 | One, teams want more eyes on every change, and any extra pair of eyes helps.
L010 [00:30.00–00:32.95] w105–w117 | Two, it is a fast way for you to learn the code base.
L011 [00:32.95–00:37.75] w118–w133 | Three, a fresh reader notices what is confusing, because you do not have the same background
L012 [00:37.75–00:38.59] w134–w136 | as the author.
   … pause 0.65s
L013 [00:39.24–00:42.22] w137–w151 | So you are not there to find a big bug that nobody else can see.
L014 [00:42.22–00:45.31] w152–w162 | You are there to read carefully and to ask honest questions.
L015 [00:45.31–00:46.93] w163–w167 | That is a real contribution.
L016 [00:46.93–00:48.04] w168–w171 | Here is the catch.
L017 [00:48.04–00:49.63] w172–w178 | Most freshers do one of two things.
L018 [00:49.63–00:53.85] w179–w194 | They approve everything with their quick looks good, or they stay silent and let their⁽?⁾ requests
L019 [00:53.85–00:54.60] w195–w197 | sit for days.
L020 [00:54.60–00:55.50] w198–w200 | Both hurt you.
L021 [00:55.50–00:57.69] w201–w208 | Let me show you what to do instead.
   … pause 0.75s
L022 [00:58.44–00:59.52] w209–w210 | Step 1.
L023 [00:59.52–01:01.52] w211–w219 | Understand the goal before you read a single line.
L024 [01:01.52–01:03.47] w220–w226 | Open the description of the pull request.
L025 [01:03.47–01:05.07] w227–w232 | Find the ticket it belongs to.
L026 [01:05.07–01:06.49] w233–w236 | Ask yourself one question.
L027 [01:06.49–01:08.38] w237–w244 | What problem is this change trying to solve?
L028 [01:08.38–01:10.77] w245–w254 | If the description is empty, that is your first comment.
L029 [01:10.77–01:14.62] w255–w268 | Politically ask the author to add what the change does and how they tested
L030 [01:15.22–01:15.56] w269–w269 | it.
L031 [01:15.56–01:16.80] w270–w274 | Then look at the size.
L032 [01:16.80–01:20.41] w275–w289 | If the change touches many files, do not try to read it all at once.
L033 [01:20.44–01:21.61] w290–w293 | Read the test first.
L034 [01:21.97–01:26.39] w294–w309 | Because tests show what the author expects the code to do, then read the main change
L035 [01:26.39–01:27.16] w310–w312 | file by file.
L036 [01:27.16–01:29.31] w313–w320 | Give yourself a time box of 30 minutes.
L037 [01:29.76–01:33.34] w321–w336 | If you are still lost after that, tell the author and⁽?⁾ ask for a short walkthrough.
L038 [01:33.34–01:35.74] w337–w342 | That is normal and seniors respect
   … pause 1.24s
L039 [01:36.98–01:37.40] w343–w343 | it.
L040 [01:37.40–01:37.77] w344–w345 | Step 2.
L041 [01:38.21–01:39.36] w346–w350 | Write comments that help, not
L042 [01:39.82–01:41.32] w351–w354 | comments that sound clever.
L043 [01:41.70–01:43.20] w355–w360 | A good comment has 3⁽?⁾ parts.
L044 [01:43.76–01:46.92] w361–w372 | What you noticed, why it matters, and a suggestion or a question.
L045 [01:47.36–01:51.75] w373–w388 | For example, instead of saying this is wrong, say I see the loop runs once for
L046 [01:51.75–01:52.64] w389–w390 | every user.
L047 [01:52.64–01:54.82] w391–w399 | Could this be slow when there are many users?
L048 [01:55.26–01:56.65] w400–w404 | Would a single query work
   … pause 0.71s
L049 [01:57.36–01:57.99] w405–w405 | here?
L050 [01:57.99–02:00.34] w406–w413 | Notice the tone you are asking not accusing.
L051 [02:00.34–02:01.42] w414–w418 | Use the words I think.
L052 [02:01.42–02:01.96] w419–w420 | Could we?
L053 [02:01.96–02:03.64] w421–w428 | Or I am not sure about this part.
L054 [02:03.64–02:05.42] w429–w435 | Also separate small things from big things.
L055 [02:05.42–02:08.88] w436–w451 | If a comment is only about style, like a name or spacing, start it with the
L056 [02:08.88–02:09.59] w452–w453 | word 'knit'.⁽?⁾
L057 [02:09.59–02:13.22] w454–w466 | That tells the author it is optional and do not forget to praise.
L058 [02:13.22–02:15.55] w467–w478 | One line like this is a clean way to handle the error.
L059 [02:15.55–02:19.00] w479–w489 | Cost you nothing and makes the author want your review again.
   … pause 0.88s
L060 [02:19.88–02:20.66] w490–w491 | Step 3.
L061 [02:20.66–02:22.11] w492–w496 | The one most⁽?⁾ fresher skip.
   … pause 0.71s
L062 [02:22.82–02:24.55] w497–w501 | Decide and close the loop.
L063 [02:24.55–02:26.55] w502–w509 | When you finish reading, you have 3 choices.
L064 [02:26.55–02:30.33] w510–w521 | Approve if you found nothing blocking, comment if you only have questions.
L065 [02:30.92–02:33.34] w522–w530 | Or request changes if something could break the product.
L066 [02:33.89–02:38.00] w531–w546 | As a fresher, if you are unsure, choose comment and write clearly what you are unsure
L067 [02:38.00–02:38.42] w547–w547 | about.
L068 [02:38.83–02:40.59] w548–w554 | Never approve code you did not read.
   … pause 0.93s
L069 [02:41.52–02:43.23] w555–w562 | Then do the part nobody tells you about.
   … pause 0.61s
L070 [02:43.84–02:47.61] w563–w578 | Check back when the author replies or pushes a fixed look again within the same day.
L071 [02:48.06–02:50.99] w579–w588 | A review that is left half-finished blocks the whole team.
L072 [02:51.52–02:54.52] w589–w604 | And if you made a mistake, say a bug got through after you approved, do not
L073 [02:54.52–02:54.96] w605–w605 | hide.
L074 [02:54.96–02:57.42] w606–w615 | Tell the team early, help fix it and learn from
   … pause 0.62s
L075 [02:58.04–02:58.26] w616–w616 | it.
L076 [02:58.26–03:00.53] w617–w625 | Every developer has approved a bug at some point.
   … pause 0.83s
L077 [03:01.36–03:04.57] w626–w641 | Let me put it all in one place so you can use it on your very
L078 [03:04.57–03:05.55] w642–w643 | next review.
L079 [03:05.55–03:08.21] w644–w652 | Before you start, read the description and the ticket.
L080 [03:08.21–03:10.45] w653–w659 | Read the tests, then the main change.
L081 [03:10.45–03:13.14] w660–w672 | Keep it to 30 minutes and ask for help if you are lost.
L082 [03:13.58–03:17.25] w673–w684 | Write comments with what you noticed, why it matters and a suggestion.
L083 [03:17.25–03:19.92] w685–w694 | Use need for small things and praise what is good.
L084 [03:19.92–03:23.21] w695–w706 | Finally, approve only what you read and check back the same day.
   … pause 0.79s
L085 [03:24.00–03:28.22] w707–w722 | If you do only this, you will already review better than many people with years of
L086 [03:28.22–03:28.92] w723–w723 | experience.
L087 [03:28.92–03:33.71] w724–w737 | So to sum up, understand the goal, write helpful comments and close the loop.
L088 [03:33.71–03:35.11] w738–w744 | Now I want to hear from you.
L089 [03:35.11–03:37.08] w745–w751 | Have you ever reviewed a pull request?
L090 [03:37.08–03:38.87] w752–w760 | Or are you about to do your first one?
L091 [03:38.87–03:41.56] w761–w771 | Comment the word review and tell me what worries you most.
L092 [03:41.56–03:42.96] w772–w776 | I will read your comments.
L093 [03:42.96–03:46.89] w777–w792 | If this helped, like the video and subscribe to crack IT so you don't miss the
L094 [03:46.89–03:47.64] w793–w794 | next update.

## Long silences (≥0.8s, -35dB)

- 01:35.74–01:36.98 (1.24s)
