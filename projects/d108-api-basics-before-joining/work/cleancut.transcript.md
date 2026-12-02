# Clean-cut transcript (clean-cut timeline — use these times for overlays, SFX, b-roll, captions)

[00:00.04–00:04.16] w0–w13 | Your team lead says just call the API and check the response, and you
[00:04.16–00:06.60] w14–w22 | nod while you have no idea what that means.
[00:06.60–00:10.09] w23–w36 | This video is for every fresher who will hear the word API in the
[00:10.09–00:12.56] w37–w42 | first week of a software job.
[00:12.56–00:15.85] w43–w56 | By the end, you will know five API basics that you can learn in
[00:15.85–00:16.72] w57–w58 | one evening.
[00:16.72–00:19.95] w59–w72 | And the fourth one can leak your company's data if you get it wrong.
[00:20.40–00:21.76] w73–w77 | First, what is an API?
[00:21.72–00:24.43] w78–w84 | The full form is Application Programming Interface.
[00:24.43–00:26.39] w85–w91 | Sounds heavy, but the idea is simple.
[00:26.39–00:27.57] w92–w95 | Think of a restaurant.
[00:27.61–00:28.48] w96–w99 | You are the app.
[00:28.48–00:30.86] w100–w108 | The kitchen is the server where the data leaves.
[00:30.86–00:32.58] w109–w114 | You never walk into the kitchen.
[00:32.58–00:35.61] w115–w127 | You tell the waiter what you want and the waiter brings it back.
[00:35.61–00:37.97] w128–w132 | The API is that waiter.
[00:38.42–00:42.21] w133–w144 | Your app sends a request and the server sends back a response.
[00:42.21–00:45.79] w145–w158 | Every time you check a train status or log in with your mobile number,
[00:45.79–00:48.27] w159–w166 | an API is doing this behind the screen.
[00:48.31–00:50.20] w167–w172 | So, basic number one is this.
[00:50.20–00:53.17] w173–w181 | Every API call is one request and one response.
[00:53.17–00:54.53] w182–w185 | Always look at both.
[00:55.00–00:59.37] w186–w198 | Basic number two, the method every request says what it wants to do.
[00:59.37–01:01.69] w199–w207 | There are four methods you will see every day.
[01:01.73–01:03.52] w208–w211 | G-E-T means read something.
[01:03.52–01:05.85] w212–w216 | P-O-S-T means create something new.
[01:05.85–01:09.17] w217–w223 | P-O-S-T means update something that already exists.
[01:09.17–01:11.12] w224–w228 | And D-E-L-E-T means remove it.
[01:11.12–01:12.80] w229–w233 | Here is why this matters.
[01:12.80–01:15.67] w234–w241 | If you are only checking data, use G-E-T.
[01:15.67–01:19.92] w242–w254 | Do not use D-E-L-E-T on a test because you may delete real records.
[01:19.92–01:23.91] w255–w268 | Freshers have done this on shared test servers and it is a very bad
[01:23.91–01:24.86] w269–w270 | first week.
[01:25.28–01:28.18] w271–w281 | Before you press send on any request, read the method first.
[01:28.18–01:30.08] w282–w287 | Basic number three, the status code.
[01:30.08–01:33.12] w288–w297 | The server answers every request with a three digit number.
[01:33.12–01:34.44] w298–w302 | It tells you what happened.
[01:34.44–01:36.67] w303–w308 | Code starting with two means success.
[01:36.67–01:38.16] w309–w311 | 200 means, OK?
[01:38.16–01:40.62] w312–w317 | 201 means something new was created.
[01:41.06–01:44.05] w318–w328 | Code starting with 4 mean the problem is on your side.
[01:44.05–01:46.25] w329–w335 | 401 means you are not logged in.
[01:46.25–01:49.65] w336–w345 | 404 means the thing you asked for was not found.
[01:49.69–01:52.71] w346–w359 | So check your URL code starting with five mean the problem is on the
[01:52.71–01:53.44] w360–w361 | server side.
[01:53.44–01:55.39] w362–w366 | 500 means the server field.
[01:55.39–01:58.17] w367–w377 | Do not spend two hours debugging your own code for this.
[01:58.17–02:00.03] w378–w383 | Tell the owner of that service.
[02:00.49–02:01.81] w384–w388 | So remember it like this.
[02:01.81–02:02.50] w389–w391 | Two is good.
[02:02.50–02:03.18] w392–w394 | Four is you.
[02:03.18–02:04.15] w395–w397 | Five is them.
[02:04.15–02:05.89] w398–w401 | Basic number four, J-S-O-N.
[02:05.89–02:08.66] w402–w411 | This is the format in which most APS send data.
[02:08.66–02:13.57] w412–w425 | It is just names and values inside curly brackets like name, colon, ravi, practice
[02:13.57–02:16.71] w426–w436 | reading it and you will find a missing field in seconds.
[02:17.15–02:20.46] w437–w448 | Now basic number five, the one I promised, the key or token.
[02:20.46–02:23.61] w449–w461 | Many API ask you for a secret key to prove who you are.
[02:23.61–02:25.53] w462–w468 | This key is like your ATM PIN.
[02:25.53–02:27.63] w469–w476 | Never paste a key in a public chat.
[02:27.63–02:30.82] w477–w489 | Never upload it to git and never put it inside the code file.
[02:30.82–02:33.94] w490–w499 | Companies keep them in environment variables or a secrets manager.
[02:33.94–02:37.12] w500–w510 | If you leak a key by mistake, tell your lead immediately.
[02:37.12–02:39.81] w511–w518 | Reporting in 10 minutes is a small problem.
[02:39.81–02:41.73] w519–w527 | Hiding it for a week is a big one.
[02:42.20–02:43.78] w528–w532 | So how do you practice?
[02:43.78–02:47.93] w533–w546 | Open a free public test API in your browser or user tool like Postman.
[02:47.93–02:49.79] w547–w550 | Send one G-E-T request.
[02:49.79–02:53.22] w551–w561 | Read the status code, then read the J-S-O-N in the response.
[02:53.22–02:56.69] w562–w575 | Do this for 30 minutes and you will already be ahead of most new
[02:56.69–02:57.42] w576–w576 | joiners.
[02:57.78–03:01.42] w577–w590 | Then change the method or break the URL on purpose and watch the status
[03:01.42–03:02.38] w591–w592 | code change.
[03:02.82–03:04.11] w593–w596 | Let me quickly recap.
[03:04.11–03:08.63] w597–w610 | One request and one response, the method, the status code, J-S-O-N and keep your
[03:08.63–03:09.42] w611–w612 | key secret.
[03:09.42–03:13.07] w613–w626 | Now tell me in the comments which one of these five did you already
[03:13.07–03:14.79] w627–w634 | know and which one was new to you.
[03:14.79–03:18.01] w635–w648 | Write the number and subscribe to crack it so you don't miss the next
[03:18.01–03:18.57] w649–w649 | video.
