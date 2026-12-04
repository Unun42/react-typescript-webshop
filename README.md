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
Primary focus was React state management, component architecture, and TypeScript basics. Spread myself quite thin by tackling a lot of new concepts and libraries at once. Focusing on fewer things would've enabled me to bite deeper into interesting concepts and refractor more properly.

I purposely avoided looking up standard practices certain code to work on my coding intuition: which resulted in some wonderfully chaotic components. <CheckoutForm> is a prime example, featuring a custom regex conditional for every single input instead of a proper validation schema.

Really enjoyed the process, nonetheless.

## FEATURES
- Product catalog fetched from DummyJSON
- Search with filters and debounced input
- Cart (add, decrement, remove)
- Checkout form
- Error handling with try-catch which propagates and state dispatch actions
