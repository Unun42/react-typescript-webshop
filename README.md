# A LEARNING PROJECT.
My first React project: a basic React SPA webshop  [`Live demo`](https://react-typescript-webshop-spa.netlify.app/)

<img width="1147" height="796" alt="product_details" src="https://github.com/user-attachments/assets/a05b2e15-aadf-4f90-8dcb-e4b82498e5e3" />

> Polished after the course. The original version: [`inlamnad-version`](https://github.com/Unun42/react-typescript-webshop/tree/inlamnad-version).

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
Primary focus was React state management, component architecture, and TypeScript basics. Spread my focus quite thin by tackling a lot of new concepts and libraries at once. Focusing on fewer things would've enabled me to bite deeper into interesting concepts and refactor more thoroughly.

Purposely avoided looking up best practices for certain code to work on my coding intuition: which resulted in some wonderfully chaotic components. `CheckoutForm` being the primary culprit, using custom regex conditionals for every input instead of something such as a shared validation schema.

Really enjoyed the process, nonetheless.

## FEATURES
- Product catalog fetched once from the DummyJSON API.
- Product detail pages.
- Search: debounced, case-insensitive, on title and category.
- Checkout form with validation per field.
- Light and dark theme that remembers the user's choice.
- Cart with add, decrement, remove and clear, saved in localStorage.

## STATE MANAGEMENT
State is handled with React Context and `useReducer`, split into products, cart and theme.

The product state has three shapes:
`{ status: "loading" }`, `{ status: "success", data }` or `{ status: "error", error }`.
The fetch hook dispatches action objects to move between them:
`{ type: "LOAD" }` before the request, `{ type: "SUCCESS", data }` when it resolves
and `{ type: "ERROR", error }` in the `catch` block. Components read `status`
and render a loading message, an error message or the products.

The cart works similarly: 
Components dispatch actions such as `{ type: "ADD", payload: { id, quantity } }`, and the reducer returns a new state without mutating the old one.

## POLISH
- Deployed on Netlify.
- Fixed page refresh and deep links.
- Added emptying checkout cart through the reducer.
- Removed dead code and unused dependencies.
- No longer store creditcard numbers in localStorage.
- Updated dependencies to fix vulnerabilities `npm audit fix`.
