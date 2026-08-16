---
title: 'How Does an LLM Work?'
description: 'Imagine autocomplete after it has read a giant library. That is the basic idea—here is what happens inside.'
pubDate: 'Aug 16 2026'
---

Suppose I say:

> The cat sat on the...

You would probably guess **mat**. You did not search a database for the answer. You guessed because you have heard lots of sentences and learned which words tend to fit together.

A large language model, or **LLM**, does something surprisingly similar. It looks at the words so far, guesses what should come next, adds that guess, and does it again.

That is the small idea hiding inside a very large machine.

## First, what does “LLM” mean?

- **Large**: it has learned billions of adjustable numbers called *parameters*.
- **Language**: it works with text and patterns found in text.
- **Model**: it is a simplified mathematical machine for making predictions.

Think of it as extremely powerful autocomplete. The autocomplete on a phone may suggest the next word. An LLM can keep making suggestions long enough to produce a recipe, a poem, or an explanation of the Moon.

## Step 1: Break the words into puzzle pieces

Computers do not see words the way we do. Before an LLM can read a sentence, it breaks the text into small pieces called **tokens**.

A token might be a whole short word, part of a long word, or even a punctuation mark. For example, “unbelievable” might be split into pieces like “un”, “believ”, and “able”. The exact pieces depend on the model.

Each token is turned into a list of numbers. Those numbers place similar or related pieces near one another in the model’s mathematical map. The model does not see the word “apple”; it works with the number-pattern that represents it.

## Step 2: Practise guessing—again and again

Before you can chat with an LLM, it goes through **training**.

During training, the model is shown a great deal of text. Part of a sentence goes in, and the model tries to predict the next token.

> The cat sat on the ___

At first, its guesses are awful. It might say “banana”. The training system compares the guess with the actual next token and nudges the model’s billions of parameters a tiny bit toward a better answer.

Then it tries another example. And another. And another.

It is like adjusting billions of tiny knobs. No single knob stores the rule “cats sit on mats”. Together, the knobs capture many overlapping patterns: grammar, writing styles, facts that appeared in the training material, and relationships between ideas.

## Step 3: Pay attention to the useful clues

Not every earlier word matters equally.

Consider this sentence:

> Sam put the ice cream in the freezer because **it** was melting.

To understand “it”, the model should pay more attention to “ice cream” than to “freezer”. LLMs use a mechanism called **attention** to work out which earlier tokens are most useful for understanding the token being processed now.

You can imagine every word shining a little flashlight at the other words. Some beams are bright because the connection is useful; others are dim. The model uses the pattern of light to build a richer understanding of the sentence.

Modern LLMs stack many layers of this process. Early layers may notice simple patterns. Later layers can combine them into more complicated relationships.

## Step 4: Pick the next token

After processing your prompt, the model gives possible next tokens a score. For our cat sentence, a pretend list might look like this:

| Possible next token | Chance |
| --- | ---: |
| mat | 62% |
| floor | 18% |
| chair | 9% |
| moon | 0.01% |

The model picks one token, adds it to the text, and starts over with the new, longer sentence.

This happens many times per second:

1. Read the tokens so far.
2. Score the possible next tokens.
3. Choose one.
4. Add it to the end.
5. Repeat.

One token is not much. Thousands of next-token choices can become a whole conversation.

## But how can guessing make something creative?

Because the model does not always choose the most likely token.

If it always chose the safest option, its writing would be repetitive. Instead, it can sometimes sample from several reasonable choices. A setting often called **temperature** controls how adventurous that sampling is.

- Lower temperature usually makes answers steadier and more predictable.
- Higher temperature allows less likely choices, which can feel more varied or surprising.

The creativity is not a secret idea waiting inside the machine. It grows one choice at a time from the patterns the model learned and the instructions and context you gave it.

## Does it understand what it says?

This depends on what we mean by “understand”.

An LLM can use concepts, follow relationships, solve some problems, and explain ideas in new ways. That is more than simply copying a sentence it saw before. But it does not understand like a person does: it has no childhood, senses, needs, or lived experience behind its words.

The safest simple picture is this:

> An LLM is a pattern learner and next-token predictor—not a tiny person living inside a computer.

## Why does it sometimes make things up?

An LLM is trained to produce a plausible continuation, not to guarantee that every statement is true.

If a wrong answer *sounds* like the kind of text that should come next, the model may confidently produce it. This is often called a **hallucination**.

It can also fail because:

- its training material was incomplete, outdated, or wrong;
- your question was unclear;
- important information did not fit in the conversation;
- the learned pattern did not generalise to this particular problem.

That is why important claims should be checked against trustworthy sources. Fluent writing is not proof.

## Is it just searching the internet?

Usually, no.

The base model generates an answer from patterns stored across its parameters. It is not normally looking up a matching paragraph in a giant filing cabinet, and it may not know about events after its training data was collected.

Some AI products can also use tools: a web search, a calculator, a code runner, or a private document library. Those tools can provide fresh or exact information, but they are extra abilities wrapped around the language model. The model itself is still choosing the next token.

## The whole story in one playground

Imagine a child who:

1. reads an enormous library;
2. plays “guess the next word” for a very long time;
3. gets a tiny correction after every guess;
4. learns which parts of a sentence deserve attention;
5. answers by guessing one small piece, then the next, very quickly.

Now replace the child with mathematics, the words with tokens, and the learned habits with billions of adjustable numbers.

That is an LLM.

Not magic. Not a database. Not a little human brain.

Just a next-piece guessing machine trained at an astonishing scale—and scale turns out to be powerful.
