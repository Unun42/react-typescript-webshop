# A LEARNING PROJECT.
My first React project: a basic webshop built as the exam project for the course *Advanced JavaScript* (Fullstack-utvecklare YH, Företagsuniversitetet).

> Polished after the course (December 2026): bug fixes and cleanup. The graded version is preserved under the tag [`inlamnad-version`](https://github.com/Unun42/react-typescript-webshop/tree/inlamnad-version).

<img width="1147" height="796" alt="product_details" src="https://github.com/user-attachments/assets/a05b2e15-aadf-4f90-8dcb-e4b82498e5e3" />

## GETTING STARTED
Requires [Node.js](https://nodejs.org/)

```bash
git clone https://github.com/Unun42/react-typescript-webshop.git
cd react-typescript-webshop
npm install
npm run dev
```
Spring forth! Navigate to http://localhost:5173

## REFLECTIONS
The main focus was React state management, component architecture and TypeScript fundamentals. I took on many new concepts and libraries at once, which spread my focus thin. Concentrating on fewer would have let me go deeper into the most interesting ones and refactor more thoroughly.

For some parts I deliberately avoided looking up standard practices, to train my own problem-solving. As a result, some components are less structured than they should be. `CheckoutForm` is the clearest example: every input has its own regex check instead of a shared validation schema.

I really enjoyed the process.

## FEATURES
- Product catalog fetched from DummyJSON
- Search with filters and debounced input
- Cart (add, decrement, remove)
- Checkout form
- Error handling with try/catch and loading, error and success states dispatched to a reducer
