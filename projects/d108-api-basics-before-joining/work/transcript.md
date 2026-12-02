# Transcript (raw timeline)

- language: eng · engine: whisper.cpp small.en
- duration: 03:21.14 · tokens: 577 · lines: 67
- legend: `L012 [mm:ss.ss–mm:ss.ss] w120–w134 | text` · `word⁽?⁾` = low ASR confidence (possible mispronunciation/mumble) · `[event]` = non-speech audio · `… pause Xs` = gap before the next line
- reference words by id (w120) or ranges (w120–w134) in work/edl.json

L001 [00:00.04–00:19.90] w0–w4 | First, what is an API?
   … pause 2.02s
L002 [00:21.92–00:24.63] w5–w11 | The full⁽?⁾ form is Application Programming Interface.
L003 [00:24.63–00:26.58] w12–w18 | Sounds heavy, but the idea is simple.
L004 [00:26.58–00:27.77] w19–w22 | Think of a restaurant.
L005 [00:27.81–00:28.68] w23–w26 | You are the app.
L006 [00:28.68–00:31.06] w27–w35 | The kitchen is the server where⁽?⁾ the data leaves.
L007 [00:31.06–00:32.78] w36–w41 | You never walk into the kitchen.
L008 [00:32.78–00:35.81] w42–w54 | You tell the waiter what you want and⁽?⁾ the waiter brings it back.
L009 [00:35.81–00:38.17] w55–w59 | The API is that waiter.
   … pause 0.78s
L010 [00:38.95–00:42.74] w60–w71 | Your app sends a request and the server sends back a response.
L011 [00:42.74–00:46.68] w72–w87 | Every time you check a train status or log in with your mobile number, an API
L012 [00:46.68–00:48.81] w88–w93 | is doing this behind the screen.
L013 [00:48.85–00:50.74] w94–w99 | So, basic number one is this.
L014 [00:50.74–00:53.71] w100–w108 | Every API call is one request and one response.
L015 [00:53.71–00:55.07] w109–w112 | Always look at both.
   … pause 0.63s
L016 [00:55.70–01:00.07] w113–w125 | Basic number two, the method every⁽?⁾ request says what it wants to do.
L017 [01:00.07–01:02.39] w126–w134 | There are four methods you will see every day.
L018 [01:02.42–01:04.22] w135–w138 | G-E-T means read⁽?⁾ something.
L019 [01:04.22–01:06.55] w139–w143 | P-O-S-T means create something new.
L020 [01:06.55–01:09.87] w144–w150 | P-O-S-T means update something that already exists.
L021 [01:09.87–01:11.82] w151–w155 | And D-E-L-E-T means remove it.
L022 [01:11.82–01:13.50] w156–w160 | Here is why this matters.
L023 [01:13.50–01:16.37] w161–w168 | If you are only checking data, use G-E-T.
L024 [01:16.37–01:20.61] w169–w181 | Do not use D-E-L-E-T on a test because⁽?⁾ you may delete real records.
L025 [01:20.61–01:25.56] w182–w197 | Freshers have done this on shared test servers and it is a very bad first week.
   … pause 0.72s
L026 [01:26.28–01:29.18] w198–w208 | Before you press send on any request, read the method first.
L027 [01:29.18–01:31.08] w209–w214 | Basic number three, the status code.
L028 [01:31.08–01:34.12] w215–w224 | The server answers every request with a three digit number.
L029 [01:34.12–01:35.44] w225–w229 | It tells you what happened.
L030 [01:35.44–01:37.67] w230–w235 | Code starting with two means success.
L031 [01:37.67–01:39.15] w236–w238 | 200 means, OK?⁽?⁾
L032 [01:39.15–01:41.62] w239–w244 | 201 means something new was created.
   … pause 0.67s
L033 [01:42.29–01:45.28] w245–w255 | Code starting with 4 mean the problem is on your side.
L034 [01:45.28–01:47.48] w256–w262 | 401 means you are not logged in.
L035 [01:47.48–01:50.89] w263–w272 | 404 means the thing you asked for was not found.
L036 [01:50.93–01:54.67] w273–w288 | So check your URL code starting with five⁽?⁾ mean the problem is on the server side.
L037 [01:54.67–01:56.62] w289–w293 | 500 means the server field.
L038 [01:56.62–01:59.41] w294–w304 | Do not spend two hours debugging your own code for this.
L039 [01:59.41–02:01.27] w305–w310 | Tell the owner of that service.
   … pause 0.66s
L040 [02:01.92–02:03.25] w311–w315 | So remember it like this.
L041 [02:03.25–02:03.93] w316–w318 | Two⁽?⁾ is good.
L042 [02:03.93–02:04.61] w319–w321 | Four is you.
L043 [02:04.61–02:05.58] w322–w324 | Five is them.
L044 [02:05.58–02:07.32] w325–w328 | Basic number four, J-S-O-N.
L045 [02:07.32–02:10.09] w329–w338 | This is the format in which most APS send data.
L046 [02:10.09–02:15.59] w339–w354 | It is just names and values inside curly brackets like name, colon, ravi, practice reading it
L047 [02:15.59–02:18.14] w355–w363 | and you will find a missing field in seconds.
   … pause 0.68s
L048 [02:18.82–02:22.13] w364–w375 | Now basic number five, the one I promised, the key or token.
L049 [02:22.13–02:25.27] w376–w388 | Many API ask you for a secret key to prove who you are.
L050 [02:25.27–02:27.19] w389–w395 | This key is like your ATM PIN.⁽?⁾
L051 [02:27.19–02:29.30] w396–w403 | Never paste a key in a public chat.
L052 [02:29.30–02:32.49] w404–w416 | Never upload it to git and never put it inside the code file.
L053 [02:32.49–02:35.61] w417–w426 | Companies keep them in environment variables or a secrets manager.
L054 [02:35.61–02:38.79] w427–w437 | If you leak a key by mistake, tell your lead immediately.
L055 [02:38.79–02:41.48] w438–w445 | Reporting in 10 minutes is a small problem.
L056 [02:41.48–02:43.40] w446–w454 | Hiding it for a week is a big one.
   … pause 0.67s
L057 [02:44.07–02:45.65] w455–w459 | So how do you practice?
L058 [02:45.65–02:49.79] w460–w473 | Open a free public test API⁽?⁾ in your browser or user tool like Postman.
L059 [02:49.79–02:51.66] w474–w477 | Send one G-E-T request.
L060 [02:51.66–02:55.09] w478–w488 | Read the status code, then read the J-S-O-N in the response.
L061 [02:55.09–02:59.29] w489–w503 | Do this for 30 minutes and you will already be ahead of most new joiners.
L062 [02:59.64–03:04.25] w504–w519 | Then change the method or break the URL on purpose and watch the status code change.
   … pause 1.00s
L063 [03:05.25–03:06.54] w520–w523 | Let me quickly recap.
L064 [03:06.54–03:11.86] w524–w539 | One request and one response, the method, the status code, J-S-O-N and keep your key secret.
L065 [03:11.86–03:15.93] w540–w555 | Now tell me in the comments which one of these five did you already know and
L066 [03:15.93–03:17.22] w556–w561 | which one was new to you.
L067 [03:17.22–03:21.00] w562–w576 | Write the number and subscribe to crack it so you don't miss the next video.

## Long silences (≥0.8s, -35dB)

- 03:04.25–03:05.25 (1.00s)
