# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim.

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content).

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**
To break it down in a way that'll make it more clear:
Synchronous = One thing at a time, in order, waiting for each to finish
Asynchronus = Start something, move on, handle the result later.
With that explanation its clear that asynchronus code is important because it keeps things responsive and enables parrellel work - multiple requests at once. Without async code, everytime you fetch data from a server, the entire webpage would freeze.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**
A **GET** request is basically just asking "Show me something" (Read/Retrieve data), You're asking for information. Nothing is being changed. A **POST** request is "Heres something new" (Create/Send data), You're sending information that creates something new.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**
**Vite** French for "fast". **Vite** is a modern build tool and development server for web projects. It is the infastructure that helps you build and run your web app. It leverages modern browser features, it serves files directly to browser, so no bundling is needed during development. **Vite** is like asychronus code it makes everything move efficently, fast and without delay.
