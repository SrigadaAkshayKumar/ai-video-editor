# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.04–00:03.87] w0–w13 | Your senior just tagged you as a reviewer on a pull request, and your
[00:03.87–00:07.45] w14–w27 | first thought is, "Who am I to review a senior's code?" This video is
[00:07.45–00:09.72] w28–w34 | for freshers in their first tech job.
[00:09.72–00:13.14] w35–w48 | By the end, you will know three simple steps to review a pull request
[00:13.14–00:16.37] w49–w59 | without fear, and the one comment that makes seniors trust you.
[00:16.37–00:20.19] w60–w73 | Stay till the end, because the third step is the one most fresher skip.
[00:20.63–00:23.91] w74–w84 | First, why would a senior ask a fresher to review code?
[00:23.91–00:25.56] w85–w89 | There are three common reasons.
[00:25.60–00:29.11] w90–w103 | One, teams want more eyes on every change, and any extra pair of eyes
[00:29.11–00:29.67] w104–w104 | helps.
[00:29.67–00:32.62] w105–w117 | Two, it is a fast way for you to learn the code base.
[00:32.62–00:36.62] w118–w131 | Three, a fresh reader notices what is confusing, because you do not have the
[00:36.62–00:38.26] w132–w136 | same background as the author.
[00:38.74–00:41.29] w137–w150 | So you are not there to find a big bug that nobody else can
[00:41.29–00:41.72] w151–w151 | see.
[00:41.72–00:44.81] w152–w162 | You are there to read carefully and to ask honest questions.
[00:44.81–00:46.43] w163–w167 | That is a real contribution.
[00:46.43–00:47.54] w168–w171 | Here is the catch.
[00:47.54–00:49.13] w172–w178 | Most freshers do one of two things.
[00:49.13–00:52.59] w179–w192 | They approve everything with their quick looks good, or they stay silent and let
[00:52.59–00:54.10] w193–w197 | their requests sit for days.
[00:54.10–00:55.00] w198–w200 | Both hurt you.
[00:55.00–00:57.19] w201–w208 | Let me show you what to do instead.
[00:57.64–00:58.72] w209–w210 | Step 1.
[00:58.72–01:00.72] w211–w219 | Understand the goal before you read a single line.
[01:00.72–01:02.67] w220–w226 | Open the description of the pull request.
[01:02.67–01:04.27] w227–w232 | Find the ticket it belongs to.
[01:04.27–01:05.69] w233–w236 | Ask yourself one question.
[01:05.69–01:07.58] w237–w244 | What problem is this change trying to solve?
[01:07.58–01:09.97] w245–w254 | If the description is empty, that is your first comment.
[01:09.97–01:13.82] w255–w268 | Politically ask the author to add what the change does and how they tested
[01:14.25–01:14.59] w269–w269 | it.
[01:14.59–01:15.83] w270–w274 | Then look at the size.
[01:15.83–01:18.93] w275–w288 | If the change touches many files, do not try to read it all at
[01:18.93–01:19.44] w289–w289 | once.
[01:19.48–01:20.64] w290–w293 | Read the test first.
[01:21.00–01:24.77] w294–w307 | Because tests show what the author expects the code to do, then read the
[01:24.77–01:26.19] w308–w312 | main change file by file.
[01:26.19–01:28.34] w313–w320 | Give yourself a time box of 30 minutes.
[01:28.79–01:31.29] w321–w334 | If you are still lost after that, tell the author and ask for a
[01:31.28–01:32.38] w335–w336 | short walkthrough.
[01:32.38–01:35.63] w337–w343 | That is normal and seniors respect it.
[01:35.63–01:36.00] w344–w345 | Step 2.
[01:36.44–01:39.55] w346–w354 | Write comments that help, not comments that sound clever.
[01:39.94–01:41.43] w355–w360 | A good comment has 3 parts.
[01:41.89–01:45.05] w361–w372 | What you noticed, why it matters, and a suggestion or a question.
[01:45.49–01:49.37] w373–w386 | For example, instead of saying this is wrong, say I see the loop runs
[01:49.37–01:50.77] w387–w390 | once for every user.
[01:50.77–01:52.95] w391–w399 | Could this be slow when there are many users?
[01:53.39–01:55.86] w400–w405 | Would a single query work here?
[01:55.86–01:58.21] w406–w413 | Notice the tone you are asking not accusing.
[01:58.21–01:59.29] w414–w418 | Use the words I think.
[01:59.29–01:59.83] w419–w420 | Could we?
[01:59.83–02:01.51] w421–w428 | Or I am not sure about this part.
[02:01.51–02:03.29] w429–w435 | Also separate small things from big things.
[02:03.29–02:06.37] w436–w449 | If a comment is only about style, like a name or spacing, start it
[02:06.37–02:07.46] w450–w453 | with the word 'knit'.
[02:07.46–02:11.09] w454–w466 | That tells the author it is optional and do not forget to praise.
[02:11.09–02:13.41] w467–w478 | One line like this is a clean way to handle the error.
[02:13.41–02:16.86] w479–w489 | Cost you nothing and makes the author want your review again.
[02:17.31–02:18.10] w490–w491 | Step 3.
[02:18.10–02:19.55] w492–w496 | The one most fresher skip.
[02:19.99–02:21.72] w497–w501 | Decide and close the loop.
[02:21.72–02:23.71] w502–w509 | When you finish reading, you have 3 choices.
[02:23.71–02:27.50] w510–w521 | Approve if you found nothing blocking, comment if you only have questions.
[02:27.95–02:30.37] w522–w530 | Or request changes if something could break the product.
[02:30.82–02:34.46] w531–w544 | As a fresher, if you are unsure, choose comment and write clearly what you
[02:34.46–02:35.35] w545–w547 | are unsure about.
[02:35.77–02:37.53] w548–w554 | Never approve code you did not read.
[02:37.99–02:39.70] w555–w562 | Then do the part nobody tells you about.
[02:40.17–02:43.24] w563–w576 | Check back when the author replies or pushes a fixed look again within the
[02:43.24–02:43.94] w577–w578 | same day.
[02:44.39–02:47.32] w579–w588 | A review that is left half-finished blocks the whole team.
[02:47.79–02:50.49] w589–w602 | And if you made a mistake, say a bug got through after you approved,
[02:50.49–02:51.22] w603–w605 | do not hide.
[02:51.22–02:54.36] w606–w616 | Tell the team early, help fix it and learn from it.
[02:54.36–02:56.63] w617–w625 | Every developer has approved a bug at some point.
[02:57.09–02:59.73] w626–w639 | Let me put it all in one place so you can use it on
[02:59.73–03:01.28] w640–w643 | your very next review.
[03:01.28–03:03.94] w644–w652 | Before you start, read the description and the ticket.
[03:03.94–03:06.19] w653–w659 | Read the tests, then the main change.
[03:06.19–03:08.88] w660–w672 | Keep it to 30 minutes and ask for help if you are lost.
[03:09.31–03:12.99] w673–w684 | Write comments with what you noticed, why it matters and a suggestion.
[03:12.99–03:15.65] w685–w694 | Use need for small things and praise what is good.
[03:15.65–03:18.94] w695–w706 | Finally, approve only what you read and check back the same day.
[03:19.40–03:23.06] w707–w720 | If you do only this, you will already review better than many people with
[03:23.06–03:24.32] w721–w723 | years of experience.
[03:24.32–03:29.11] w724–w737 | So to sum up, understand the goal, write helpful comments and close the loop.
[03:29.11–03:30.51] w738–w744 | Now I want to hear from you.
[03:30.51–03:32.48] w745–w751 | Have you ever reviewed a pull request?
[03:32.48–03:34.27] w752–w760 | Or are you about to do your first one?
[03:34.27–03:36.96] w761–w771 | Comment the word review and tell me what worries you most.
[03:36.96–03:38.36] w772–w776 | I will read your comments.
[03:38.36–03:41.85] w777–w790 | If this helped, like the video and subscribe to crack IT so you don't
[03:41.85–03:43.04] w791–w794 | miss the next update.
