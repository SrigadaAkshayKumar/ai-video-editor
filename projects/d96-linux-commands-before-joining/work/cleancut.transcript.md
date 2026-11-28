# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.03–00:03.57] w0–w12 | "Your first day on a software project can go wrong in one minute.
[00:03.57–00:07.09] w13–w26 | Your lead says check the log on the server, and you stare at a
[00:07.09–00:09.20] w27–w32 | black screen with a blinking cursor.
[00:09.20–00:12.63] w33–w46 | This video is for every fresher who has joined or will join a tech
[00:12.63–00:13.36] w47–w47 | company.
[00:13.81–00:16.97] w48–w61 | By the end, you will know five Linux habits that cover most of what
[00:16.97–00:19.95] w62–w75 | a fresher does on a server in the first month, and the fifth one
[00:19.95–00:24.18] w76–w89 | protects you from the single command that can delete a whole folder in seconds."
[00:24.61–00:25.30] w90–w91 | "Habit 1.
[00:25.30–00:26.76] w92–w96 | Always know where you are.
[00:26.76–00:30.36] w97–w110 | A Linux terminal has no folders you can see, so three small commands to
[00:30.36–00:31.66] w111–w114 | the looking for you.
[00:31.66–00:35.50] w115–w126 | The first is pwd, which prints the folder you are standing in.
[00:35.50–00:38.86] w127–w137 | The second is ls, which lists what is inside that folder.
[00:38.86–00:43.39] w138–w151 | The third is cd, which moves you into another folder." "Here is the habit.
[00:43.39–00:46.90] w152–w165 | Before you run anything that changes a file, run pwd, and then ls 2
[00:46.90–00:51.01] w166–w178 | seconds, and you know exactly where you are and what is around you.
[00:51.01–00:55.54] w179–w192 | Most beginner accidents happen because someone was in the wrong folder and did not
[00:55.54–00:56.07] w193–w193 | check.
[00:56.52–01:00.41] w194–w204 | Remember that because it comes back in habit 5." "Habit 2.
[01:00.41–01:01.15] w205–w206 | Learn grep.
[01:01.15–01:03.62] w207–w215 | It is the most used command in real projects.
[01:03.62–01:05.85] w216–w222 | Grep searches for a word inside files.
[01:05.85–01:10.85] w223–w234 | Suppose your lead says "Find which request failed for order number 456".
[01:10.85–01:13.50] w235–w243 | You do not open a huge file and scroll.
[01:13.50–01:16.62] w244–w255 | You run grep, then the word you want, then the file name.
[01:16.62–01:21.34] w256–w269 | In one second, only the matching lines appear." "Two flags are worth learning now.
[01:21.34–01:24.12] w270–w278 | The flag I make the search ignore capital letters.
[01:24.12–01:27.68] w279–w292 | The flag n shows the line number of each match, so you can tell
[01:27.68–01:29.99] w293–w299 | your lead exactly where you found it.
[01:30.41–01:31.64] w300–w304 | And here is the catch.
[01:31.64–01:35.22] w305–w318 | Grep is case sensitive by default, so a search for error will miss the
[01:35.22–01:36.99] w319–w324 | word error with the capital E.
[01:37.43–01:40.71] w325–w335 | That is why most people add the flag I..." "Habit 3.
[01:40.71–01:42.83] w336–w343 | Watch a log live with a tail command.
[01:42.83–01:46.80] w344–w357 | When an application runs on a server, it writes a diary called a log.
[01:46.80–01:49.17] w358–w365 | Tail shows the last lines of that file.
[01:49.17–01:52.61] w366–w379 | Add the flag, f and tail keeps the file open and shows new lines
[01:52.61–01:55.81] w380–w388 | as they are written." "So the workflow is simple.
[01:55.81–01:59.03] w389–w402 | Open the log with tail and the f flag, then repeat the problem in
[01:59.03–02:00.08] w403–w404 | the application.
[02:00.08–02:02.73] w405–w414 | You will see the error appear in front of you.
[02:02.73–02:06.74] w415–w428 | Now press ctrl and c to stop watching." "Then combine habits 2 and 3,
[02:06.74–02:09.89] w429–w442 | run grep on the log file to find the failure, and share the exact
[02:09.89–02:11.09] w443–w446 | line with your team.
[02:11.09–02:14.24] w447–w460 | A message like 'at this time I see this error on this line' makes
[02:14.24–02:16.53] w461–w467 | seniors trust you very fast." "Habit 4.
[02:16.53–02:18.58] w468–w472 | Read files without changing them.
[02:18.58–02:21.07] w473–w482 | Use cat to print a small file on the screen.
[02:21.07–02:23.17] w483–w489 | For a long file, use less instead.
[02:23.17–02:26.92] w490–w503 | Less let you scroll with the arrow keys, search by typing a slash and
[02:26.92–02:31.24] w504–w517 | a word and quit by pressing the letter Q." "Why not open every file
[02:31.24–02:32.08] w518–w520 | in an editor?
[02:32.08–02:36.35] w521–w534 | Because a careless keypress in an editor can change a configuration file on a
[02:36.35–02:37.34] w535–w536 | shared server.
[02:37.34–02:39.82] w537–w542 | Reading with less cannot change anything.
[02:39.82–02:44.54] w543–w556 | As a fresher, write first and edit only when someone has told you to."
[02:44.99–02:45.79] w557–w558 | "Habit 5.
[02:45.79–02:48.74] w559–w569 | The one I promised, be very careful with the rm command.
[02:48.74–02:49.78] w570–w572 | rm removes files.
[02:49.78–02:51.68] w573–w579 | On Linux, there is no recycle bin.
[02:51.68–02:54.70] w580–w591 | Once a file is removed from a server, it is usually gone.
[02:54.70–02:58.79] w592–w605 | And the version with the flags, rnf removes a folder with everything inside it
[02:58.79–03:04.73] w606–w619 | without asking you a single question." "Real teams have lost work because someone typed
[03:04.73–03:08.13] w620–w633 | it in the wrong folder or put a space in the wrong place in
[03:08.13–03:08.87] w634–w635 | the path.
[03:08.87–03:10.42] w636–w639 | So follow three rules.
[03:10.42–03:12.04] w640–w644 | One, run pwdn ls first.
[03:12.04–03:16.48] w645–w658 | Two, never use the rnf flags together on a shared server unless a senior
[03:16.48–03:17.96] w659–w662 | watches you do it.
[03:17.96–03:21.53] w663–w676 | Three, if you are not sure, move the file to a backup folder instead
[03:21.53–03:26.08] w677–w690 | of removing it." "If a file does get deleted by mistake, tell your lead
[03:26.08–03:27.03] w691–w691 | immediately.
[03:27.03–03:30.36] w692–w701 | Teams usually have backups, but only if they know early.
[03:30.36–03:33.25] w702–w714 | So to sum up, know where you are with pwdn ls and cd.
[03:33.25–03:34.45] w715–w717 | Search with grape.
[03:34.45–03:35.80] w718–w721 | Watch logs with tail.
[03:35.80–03:36.86] w722–w724 | Read with less.
[03:36.86–03:40.16] w725–w737 | And treat rm with respect." "You do not need a server to practice.
[03:40.16–03:44.10] w738–w751 | Install a free Linux setup on your laptop or use the Linux terminal that
[03:44.10–03:46.46] w752–w757 | comes with many free coding platforms.
[03:46.46–03:51.33] w758–w771 | And spend 20 minutes a day on these five habits for one week." "After
[03:51.33–03:54.39] w772–w785 | a week, a black screen will stop scaring you." "Now tell me in the
[03:54.38–03:58.36] w786–w799 | comments, which of these five did you already know and which one was new?
[03:58.36–04:02.14] w800–w811 | Write the number and subscribe so you don't miss the next update."
