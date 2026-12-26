# How to prepare for your first developer interview
<!-- date: 2026-12-26; tutorials: javascript, express-auth, dsa -->

Explain a project in two minutes, answer common questions with reasons, stay calm in live coding, and train with the viva questions here.

For a first job, nobody expects you to know everything. The interviewers want to find out how you think, whether you understand your own code, and what you do when you're stuck. You can practice all three.

## Explain one project in two minutes

"Tell us about one of your projects" is a question that you can expect, so prepare the answer well. Five sentences are enough:

1. **Who is it for, and what can they do with it?**
2. **What is it made of?** Name the main parts, not every library.
3. **One decision and its reason.**
4. **One problem, and how you found the cause.**
5. **What you would improve next.**

For the [clinic API](../../15-express-auth-api/README.md) on this website, the third sentence could be: "The database refuses two appointments at the same time with the same doctor. A check in the code isn't enough, because two patients can click at the same moment." That says more than a list of ten technologies, because it shows a reason. The lesson behind it is [Two Requests at Once](../../15-express-auth-api/CONCEPTS.md#two-requests-at-once).

Then expect "why?" after each sentence. Why PostgreSQL? What happens if the server stops in the middle? Which part would become slow first? Only talk about code that you can explain. If you followed a course, say so, and then show what you changed yourself.

## Questions, and what a good answer shows

Interviewers often care more about the reason than about the right word. A useful pattern is: a short answer, the reason, an example from your project, and one limit.

**"What does this print?"**

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
```

The answer is A, D, C, B. The reason is the interesting part: running code finishes first, then waiting promises, then timers. A timer of 0 milliseconds still has to wait. See [Event Loop](../../03-javascript/CONCEPTS.md#event-loop).

**"How do you store passwords?"** "As a hash from a slow algorithm such as Argon2id or bcrypt, so that a thief can try only a few guesses per second. SHA-256 is too fast for this." The second sentence shows that you know why. See [Storing Passwords](../../15-express-auth-api/CONCEPTS.md#storing-passwords).

**"A page has become slow. What do you do?"** The trap is to name a solution at once. Measure first: is it the browser, the server or the database? If a query is slow, look at its plan with `EXPLAIN ANALYZE`, and only then add an index. See [Indexes and EXPLAIN](../../14-postgresql/CONCEPTS.md#indexes-and-explain).

**Something that you've never heard of.** Don't guess with a confident voice. Say what you know, what you assume, and how you would find out: "I haven't used Redis. I know that it keeps data in memory, so I'd expect it to be fast and to need a plan for a restart. I'd check that in its documentation."

## Live coding: talk before you type

You get a small task, for example: "Find the first product code that appears twice." Many people start to type at once. First ask what the task means. In `P7, P2, P2, P7`, is the answer P2, because its second copy comes first? Or P7, because it stands first in the list? What should come back if nothing appears twice?

Say your plan, then write the version that you're sure about:

```js
function firstRepeated(codes) {
  const seen = new Set();
  for (const code of codes) {
    if (seen.has(code)) return code;
    seen.add(code);
  }
  return null;
}

console.log(firstRepeated(["P7", "P2", "P2", "P7"])); // P2
console.log(firstRepeated(["P7", "P2"])); // null
console.log(firstRepeated([])); // null
```

Then do three things without being asked. Try a normal case, a case without a result and an empty list. Say what it costs: one walk through the list, and memory for the codes that were seen. And name the other way: two nested loops need no extra memory, but they get slow with long lists.

If you're stuck, say where: "I can find a repeated code, but I don't know yet how to remember the old ones." Then the interviewer can help you, and working with help is part of the job. To practice, solve small tasks in the [editor](https://boilerplate-tutorials.vercel.app/try) while you speak aloud. The lesson [Hash Maps](../../18-dsa/CONCEPTS.md#hash-maps) has a similar task, and the [data structures and algorithms project](../../18-dsa/README.md) has the other usual patterns.

## Ask them something too

At the end you'll hear "Do you have questions?" Good questions also protect you from a job that doesn't fit:

- Who reviews my code, and how does a change get to the customers?
- What would I work on in the first month?
- Who can I ask when I'm stuck?
- How do you notice that something is broken?
- What are the working hours, the salary and the trial period? If nobody has told you, this is a normal question.

If you don't know how a review works, read [Pull Requests and Code Reviews](../../13-git-github/CONCEPTS.md#pull-requests-and-code-reviews) before.

## Train with the viva questions on this website

Reading an answer feels like knowing it. Saying it aloud is different. That's why every tutorial here has a [viva page](https://boilerplate-tutorials.vercel.app/viva):

1. Choose the tutorial that fits the job, and press **Ask me a question**. You get one question at a time, in random order.
2. Answer aloud, in full sentences, before you open the answer.
3. Compare the reason, not the words. Did you say why?
4. If the reason was missing, read the lesson again and explain it to a friend.
5. Come back after two or three days and start again.

The button chooses from all levels. If that's too hard, scroll down to the questions of the beginner level, and stay there until you can answer them without stopping. Practice in Bangla and in English, because you may not know which language the interview will be in. And put your project on GitHub with a README that says how to start it, so that the interviewers can try it before they meet you.
