# How to learn programming without getting lost in tutorials
<!-- date: 2026-12-26; tutorials: html, javascript, git -->

Read a little code, change it, build something without help, and repeat. With a weekly plan for people who have one hour a day.

## Why one more tutorial doesn't help

In a tutorial, somebody else makes every decision: which function to write, what to call it, what to try when it fails. You type the same code and it works, so it feels as if you could do it alone. Then you open an empty file, and the first line doesn't come.

Reading and watching aren't useless. They are only the first step. A large review of study methods rated two as the most effective: testing yourself, and spreading practice over several days. Reading the same text again was one of the less useful ones ([summary by one of its authors](https://www.aft.org/ae/fall2013/dunlosky)). The method below is built on these two.

## Four steps for every new idea

Take one small idea at a time. Here it is adding up a shopping cart with [`reduce`](../../03-javascript/CONCEPTS.md#array-methods).

**1. Read.** Go through the code slowly and say what each line does. Write down the result that you expect *before* you run it.

```js
const cart = [
  { name: "Jute tote bag", price: 850, quantity: 2 },
  { name: "Set of six coasters", price: 320, quantity: 1 },
];

function getTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

console.log(getTotal(cart));
```

It prints `2020`. If you expected something else, you have found the line that you need to study.

**2. Change.** Change one thing, guess again, then run. For example, delete the `, 0` near the end. Now it prints `[object Object]320`. So that is what the zero is for: it's the start value. Without it, JavaScript starts with the first product itself and joins text to it.

Then make a change that a shop could need. Delivery costs 60 taka, but it's free from 2,000 taka.

**3. Build without help.** Close the lesson, open an empty file and solve a problem that is similar, but not the same:

> A library charges 5 taka for each day that a book is late, but never more than 50 taka for one book. Three books are 3, 0 and 12 days late. How much does the reader pay?

The right answer is 65. You may look up how `reduce` works, but you may not open the finished cart. Being stuck for ten minutes is part of this step. It isn't a sign that programming is not for you.

**4. Repeat.** Solve it again a few days later, from an empty file. Only then do you see what you have kept.

## A weekly plan for one hour a day

| Day | What you do in your hour |
|---|---|
| Saturday | Read one new lesson, run its example and take its quiz |
| Sunday | Change the example in five small ways, and guess each result first |
| Monday | Read a second lesson on the same subject and take its quiz |
| Tuesday | Empty file: solve one small problem that needs both lessons |
| Wednesday | Work on your own project |
| Thursday | Continue the project, and save it with a [commit](../../13-git-github/CONCEPTS.md#working-tree-staging-and-commits) |
| Friday | 20 minutes: old quizzes and viva questions. Then rest |

Two new lessons a week don't look like much, but they are about a hundred in a year. If you miss a day, continue with the next one. Don't try to do two days at once.

Your own project can be small: a page for a family shop, a list of bills, a bus timetable. If you have never built anything, start with the [HTML project](../../01-html/README.md). The [learning path](../../LEARNING-PATH.md#how-to-use-this-path) tells you what comes next, and each of its steps ends with a list of things that you should be able to do. Use that list to decide when to move on, not the number of videos you have watched.

## Get more out of the quizzes, viva questions and projects

- **Quiz.** Every lesson ends with three questions. Answer them from memory, without scrolling up. When an answer is wrong, write three lines of code that prove the right one. A few days later, take the quiz of the whole tutorial. It has one question from each lesson.
- **Viva.** Press "Ask me a question" and say your answer aloud before you open the written one. If the words don't come, you recognize the idea, but you can't use it yet.
- **Project.** Run it first. Then follow the list "Read the code in this order" in its README, and do the experiments under "Try it". At the end, delete one [function](../../03-javascript/CONCEPTS.md#functions) and write it again yourself.

## Use an AI assistant without cheating yourself

In an experiment with almost a thousand high school students, those who practiced math with an ordinary chatbot got 48% better grades in the practice than a group without one. In the exam, nobody had a chatbot, and their grades were 17% worse than those of the group that had never used it. A second version, made to protect learning, avoided most of that harm ([Bastani and others, 2025](https://doi.org/10.1073/pnas.2422633122)).

So let the assistant teach, and do the writing yourself:

1. Try alone for at least 15 minutes.
2. Ask for a hint, not for code. This prompt works for most problems:

   ```text
   I'm learning JavaScript. This function should add up the fines for late books.
   Here are my code, the result I expected and the result I got.
   Don't write the solution. Ask me one question that helps me find the mistake.
   ```

3. Explain the solution in your own words, and ask what is wrong or missing in your explanation.
4. Close the chat and write the code again from an empty file.
5. Check what it told you. Run the code and open the official documentation, because an assistant can be wrong and still sound certain.

One rule is enough to remember: a line that you can't explain doesn't belong in your project yet.

You can start now. Open the lesson on [array methods](../../03-javascript/CONCEPTS.md#array-methods), do steps 1 and 2 today, and write the library's fines tomorrow.
