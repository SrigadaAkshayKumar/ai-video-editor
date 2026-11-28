# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 04:08.18 · tokens: 812 · lines: 88
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.03–00:03.57] w0–w12 | "Your first day on a software project can go wrong in one minute.
L002 [00:03.57–00:07.98] w13–w28 | Your lead says check the log on the server, and you stare at a black screen
L003 [00:07.98–00:09.20] w29–w32 | with a blinking cursor.
L004 [00:09.20–00:13.36] w33–w47 | This video is for every fresher who has joined or will join a tech company.
L005 [00:13.81–00:17.46] w48–w63 | By the end, you will know five Linux habits that cover most of what a fresher
L006 [00:17.46–00:20.99] w64–w79 | does on a server in the first month, and the fifth one protects you from the
L007 [00:20.99–00:24.18] w80–w89 | single command that can delete a whole folder in seconds."
   … pause 0.93s
L008 [00:25.11–00:25.80] w90–w91 | "Habit 1.⁽?⁾
L009 [00:25.80–00:27.26] w92–w96 | Always know where you are.
L010 [00:27.26–00:31.47] w97–w112 | A Linux terminal has no folders you can see, so three small commands to the looking
L011 [00:31.47–00:32.16] w113–w114 | for you.
L012 [00:32.16–00:36.00] w115–w126 | The first is pwd, which prints the folder you are standing in.
L013 [00:36.00–00:39.36] w127–w137 | The second is ls, which lists what is inside that folder.
L014 [00:39.36–00:42.40] w138–w147 | The third is cd, which moves you into another folder."
   … pause 2.21s
L015 [00:44.61–00:45.66] w148–w151 | "Here is the habit.
L016 [00:45.66–00:49.89] w152–w167 | Before you run anything that changes a file, run pwd, and then ls 2⁽?⁾ seconds, and
L017 [00:49.89–00:53.28] w168–w178 | you know exactly where you are and what is around you.
L018 [00:53.28–00:58.34] w179–w193 | Most beginner accidents happen because someone was in the wrong folder and did not check.
L019 [00:58.82–01:01.50] w194–w202 | Remember that because it comes back in habit 5."
   … pause 0.60s
L020 [01:02.10–01:02.84] w203–w204 | "Habit 2.
L021 [01:02.84–01:03.58] w205–w206 | Learn grep.
L022 [01:03.58–01:06.05] w207–w215 | It is the most used command in real projects.
L023 [01:06.05–01:08.28] w216–w222 | Grep searches for a word inside files.
L024 [01:08.28–01:13.29] w223–w234 | Suppose your lead says "Find which request failed for order number 456".
L025 [01:13.29–01:15.94] w235–w243 | You do not open a huge file and scroll.
L026 [01:15.94–01:19.05] w244–w255 | You run grep, then the word you want, then the file name.
L027 [01:19.05–01:21.37] w256–w263 | In one second, only the matching lines appear."
   … pause 0.76s
L028 [01:22.13–01:24.07] w264–w269 | "Two flags are worth learning now.
L029 [01:24.07–01:26.85] w270–w278 | The flag I make the⁽?⁾ search ignore capital letters.
L030 [01:26.85–01:30.92] w279–w294 | The flag n⁽?⁾ shows the line number of each match, so you can tell your lead
L031 [01:30.92–01:32.72] w295–w299 | exactly where you found it.
L032 [01:33.28–01:34.51] w300–w304 | And here is the catch.
L033 [01:34.51–01:38.62] w305–w320 | Grep is case sensitive by default, so a search for error will miss the word error
L034 [01:38.62–01:39.86] w321–w324 | with the capital E.
L035 [01:40.29–01:42.34] w325–w333 | That is why most people add the flag I..."⁽?⁾
   … pause 0.62s
L036 [01:42.95–01:43.74] w334–w335 | "Habit 3.
L037 [01:43.74–01:45.86] w336–w343 | Watch a log live with a⁽?⁾ tail command.
L038 [01:45.86–01:49.83] w344–w357 | When an application runs on a server, it writes a diary called a log.
L039 [01:49.83–01:52.21] w358–w365 | Tail shows the last lines of that file.
L040 [01:52.21–01:55.98] w366–w381 | Add the flag, f and tail keeps the file open and shows new lines as they
L041 [01:55.98–01:57.30] w382–w383 | are written."
   … pause 0.63s
L042 [01:57.93–01:59.01] w384–w388 | "So the workflow is simple.
L043 [01:59.01–02:03.28] w389–w404 | Open the log with tail and the f flag, then repeat the problem in the application.
L044 [02:03.28–02:05.93] w405–w414 | You will see the error appear in front of you.
L045 [02:05.93–02:10.36] w415–w430 | Now press ctrl and c to stop watching." "Then combine habits 2 and 3, run grep
L046 [02:10.36–02:14.29] w431–w446 | on the log file to find the failure, and share the exact line with your team.
L047 [02:14.29–02:18.04] w447–w462 | A message like 'at this time I see this error on this line' makes seniors trust
L048 [02:18.04–02:19.01] w463–w465 | you very fast."
   … pause 0.63s
L049 [02:19.64–02:19.90] w466–w467 | "Habit 4.
L050 [02:19.90–02:21.94] w468–w472 | Read files without changing them.
L051 [02:21.94–02:24.44] w473–w482 | Use cat to print a small file on the screen.
L052 [02:24.44–02:26.54] w483–w489 | For a long file, use less instead.
L053 [02:26.54–02:30.55] w490–w505 | Less let you scroll with the arrow keys, search by typing a slash and a word
L054 [02:30.55–02:32.88] w506–w512 | and quit by pressing the letter⁽?⁾ Q."
   … pause 0.68s
L055 [02:33.56–02:35.68] w513–w520 | "Why not open every file in an editor?
L056 [02:35.68–02:40.94] w521–w536 | Because a careless keypress in an editor can change a configuration file on a shared server.
L057 [02:40.94–02:43.42] w537–w542 | Reading with less cannot change anything.
L058 [02:43.42–02:48.14] w543–w556 | As a fresher, write first and edit only when someone has told you to."
   … pause 0.65s
L059 [02:48.79–02:49.59] w557–w558 | "Habit 5.
L060 [02:49.59–02:52.53] w559–w569 | The one I promised, be very careful with the rm command.
L061 [02:52.53–02:53.58] w570–w572 | rm removes files.
L062 [02:53.58–02:55.48] w573–w579 | On Linux, there is no recycle bin.
L063 [02:55.48–02:58.50] w580–w591 | Once a file is removed from a server, it is usually gone.
L064 [02:58.50–03:03.40] w592–w607 | And the version with the flags, rnf removes a folder with everything inside it without asking
L065 [03:03.40–03:05.09] w608–w611 | you a single question."
   … pause 1.00s
L066 [03:06.08–03:10.89] w612–w627 | "Real teams have lost work because someone typed it in the wrong folder or put a
L067 [03:10.87–03:13.23] w628–w635 | space in the wrong place in the path.
L068 [03:13.23–03:14.79] w636–w639 | So follow three rules.
L069 [03:14.79–03:16.41] w640–w644 | One, run pwdn ls first.
L070 [03:16.41–03:21.58] w645–w660 | Two, never use the rnf flags together on a shared server unless a senior watches you
L071 [03:21.58–03:22.33] w661–w662 | do it.
L072 [03:22.33–03:26.53] w663–w678 | Three, if you are not sure, move the file to a backup folder instead of removing
L073 [03:26.53–03:27.03] w679–w679 | it."
L074 [03:27.63–03:31.53] w680–w691 | "If a file does get deleted by mistake, tell your lead immediately.
L075 [03:31.53–03:34.86] w692–w701 | Teams usually have backups, but only if they know early.
L076 [03:34.86–03:37.75] w702–w714 | So to⁽?⁾ sum up, know where you are with pwdn ls and cd.
L077 [03:37.75–03:38.95] w715–w717 | Search with grape.
L078 [03:38.95–03:40.30] w718–w721 | Watch logs with tail.
L079 [03:40.30–03:41.36] w722–w724 | Read with less.
L080 [03:41.36–03:43.15] w725–w729 | And treat rm with respect."
   … pause 1.26s
L081 [03:44.41–03:45.49] w730–w737 | "You do not need a server to practice.
L082 [03:45.49–03:50.04] w738–w753 | Install a free Linux setup on your laptop or use the Linux terminal that comes with
L083 [03:50.04–03:51.80] w754–w757 | many free coding platforms.
L084 [03:51.80–03:55.87] w758–w770 | And spend 20 minutes a day on these five habits for one week."
L085 [03:56.43–03:59.34] w771–w780 | "After a week, a black screen will stop scaring you."
   … pause 1.01s
L086 [04:00.35–04:03.52] w781–w796 | "Now tell me in the comments, which of these five did you already know and which
L087 [04:03.52–04:04.36] w797–w799 | one was new?
L088 [04:04.36–04:08.14] w800–w811 | Write the number and subscribe so you don't miss the next update."

## Long silences (≥0.8s, -35dB)

- 00:24.18–00:25.08 (0.90s)
- 00:42.40–00:44.61 (2.21s)
- 03:05.09–03:06.08 (1.00s)
- 03:43.15–03:44.41 (1.26s)
- 03:59.34–04:00.35 (1.00s)
